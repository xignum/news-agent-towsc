import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Request } from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TRACKING_PARAMS = new Set([
  'fbclid',
  'gclid',
  'oc',
  'ref',
  'mc_cid',
  'mc_eid',
  'yclid',
  'igshid',
  '_hsenc',
  '_hsmi',
  's',
  'smid',
]);

const PAYWALLED_DOMAINS = [
  'ft.com',
  'bloomberg.com',
  'about.bnef.com',
  'rechargenews.com',
  'windpowermonthly.com',
  'tradewindsnews.com',
  'lloydslist.com',
  'rivieramm.com',
  'asia.nikkei.com',
  'nikkei.com',
  'wsj.com',
  'economist.com',
  '4coffshore.com',
  'woodmac.com',
  'spglobal.com',
  'argusmedia.com',
  'montelnews.com',
];

export function isPaywalledUrl(rawUrl: string, title = '', summary = ''): boolean {
  try {
    const hostname = new URL(rawUrl).hostname.toLowerCase();
    for (const domain of PAYWALLED_DOMAINS) {
      if (hostname === domain || hostname.endsWith(`.${domain}`)) {
        return true;
      }
    }
    if (hostname.endsWith('koreawindintel.com') && (/weekly/i.test(title) || /Members-only briefing/i.test(summary))) {
      return true;
    }
    if (hostname.endsWith('windtaiwan.com') && /WindTAIWAN 會員全文/.test(summary)) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function canonicalizeUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl.trim());
    u.protocol = u.protocol.toLowerCase();
    u.hostname = u.hostname.toLowerCase();
    if ((u.protocol === 'https:' && u.port === '443') || (u.protocol === 'http:' && u.port === '80')) {
      u.port = '';
    }
    for (const key of Array.from(u.searchParams.keys())) {
      if (TRACKING_PARAMS.has(key.toLowerCase()) || /^utm_/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    u.searchParams.sort();
    u.hash = '';
    const str = u.toString();
    return u.pathname.length > 1 ? str.replace(/\/+$/, '') : str;
  } catch {
    return rawUrl.trim().split('#')[0].replace(/\/+$/, '');
  }
}

export function hashArticleId(canonicalUrl: string): string {
  const normalized = canonicalizeUrl(canonicalUrl);
  const digest = crypto.createHash('sha256').update(normalized).digest('hex');
  return `art_${digest.slice(0, 24)}`;
}

function isPrivateIp(ip: string): boolean {
  if (!ip) return true;
  if (ip.startsWith('::ffff:')) {
    return isPrivateIp(ip.slice(7));
  }
  const version = net.isIP(ip);
  if (version === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (version === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (/^f[cd]/i.test(lower)) return true; // fc00::/7 ULA
    if (/^fe[89ab]/i.test(lower)) return true; // fe80::/10 link-local
    return false;
  }
  return true;
}

export async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Blocked unsupported URL protocol.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Blocked URL containing embedded credentials.');
  }
  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    throw new Error('Blocked internal hostname.');
  }
  if (net.isIP(host) !== 0) {
    if (isPrivateIp(host)) {
      throw new Error('Blocked private IP address.');
    }
    return parsed;
  }
  const records = await dns.lookup(host, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error('Could not resolve hostname.');
  }
  for (const rec of records) {
    if (isPrivateIp(rec.address)) {
      throw new Error('Blocked private network destination.');
    }
  }
  return parsed;
}

function extractErrorCauseDetails(err: unknown): { code: string; message: string } {
  if (!err || typeof err !== 'object') {
    return { code: '', message: String(err || '') };
  }
  const top = err as { code?: unknown; message?: unknown; cause?: unknown };
  const cause =
    top.cause && typeof top.cause === 'object'
      ? (top.cause as { code?: unknown; message?: unknown })
      : null;
  const code = String(cause?.code || top.code || '').trim();
  const message = String(cause?.message || top.message || '').trim();
  return { code, message };
}

export async function safeFetchPublic(
  rawUrl: string,
  options: {
    method?: 'GET' | 'POST';
    headers?: Record<string, string>;
    body?: string;
    timeoutMs?: number;
    maxBytes?: number;
    maxRedirects?: number;
  } = {}
): Promise<{ status: number; headers: Headers; finalUrl: string; text: string }> {
  const timeoutMs = options.timeoutMs ?? 30000;
  const maxBytes = options.maxBytes ?? 2 * 1024 * 1024;
  const maxRedirects = options.maxRedirects ?? 5;

  let currentUrl = rawUrl;
  let hops = 0;
  const requestStartMs = Date.now();
  const deadlineMs = requestStartMs + timeoutMs;

  while (true) {
    const dnsRemainingMs = Math.max(1000, deadlineMs - Date.now());
    let dnsHost = currentUrl;
    try {
      dnsHost = new URL(currentUrl).hostname || currentUrl;
    } catch {
      // let assertSafePublicUrl validate invalid URL
    }

    let dnsTimer: ReturnType<typeof setTimeout> | undefined;
    const safeUrl = await Promise.race([
      assertSafePublicUrl(currentUrl),
      new Promise<never>((_resolve, reject) => {
        dnsTimer = setTimeout(() => {
          reject(
            new Error(
              `Timeout during DNS lookup (${dnsHost}, ${Date.now() - requestStartMs}ms)`
            )
          );
        }, Math.min(10000, dnsRemainingMs));
      }),
    ]).finally(() => {
      if (dnsTimer) clearTimeout(dnsTimer);
    });

    const fetchRemainingMs = deadlineMs - Date.now();
    if (fetchRemainingMs <= 0) {
      throw new Error(
        hops > 0
          ? `Timeout after ${hops} redirect(s) waiting for ${safeUrl.hostname} (${Date.now() - requestStartMs}ms)`
          : `Timeout waiting for server response / TTFB from ${safeUrl.hostname} (${Date.now() - requestStartMs}ms)`
      );
    }

    const controller = new AbortController();
    let stage: 'headers' | 'body' = 'headers';
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, fetchRemainingMs);

    try {
      const res = await fetch(safeUrl.toString(), {
        method: options.method ?? 'GET',
        headers: options.headers,
        body: options.body,
        redirect: 'manual',
        signal: controller.signal,
      }).catch((err: unknown) => {
        const elapsedMs = Date.now() - requestStartMs;
        const { code, message } = extractErrorCauseDetails(err);
        const isTimeout =
          timedOut ||
          /timeout|timed out|aborted|und_err_connect_timeout|und_err_headers_timeout|etimedout/i.test(
            `${code} ${message}`
          );
        if (isTimeout) {
          if (/und_err_connect_timeout|etimedout|connect_timeout/i.test(`${code} ${message}`)) {
            throw new Error(`Timeout during TCP/TLS connect (${safeUrl.hostname}, ${elapsedMs}ms)`);
          }
          if (hops > 0) {
            throw new Error(
              `Timeout after ${hops} redirect(s) waiting for ${safeUrl.hostname} (${elapsedMs}ms)`
            );
          }
          throw new Error(
            `Timeout waiting for server response / TTFB from ${safeUrl.hostname} (${elapsedMs}ms)`
          );
        }
        const detail = [code, message].filter(Boolean).join(': ');
        throw new Error(detail || 'Network fetch failed');
      });

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        if (location && hops < maxRedirects) {
          await res.body?.cancel().catch(() => undefined);
          hops += 1;
          currentUrl = new URL(location, safeUrl.toString()).toString();
          continue;
        }
      }

      if (res.status === 304) {
        await res.body?.cancel().catch(() => undefined);
        return { status: 304, headers: res.headers, finalUrl: safeUrl.toString(), text: '' };
      }

      const contentLength = Number(res.headers.get('content-length') || 0);
      if (contentLength > maxBytes) {
        await res.body?.cancel().catch(() => undefined);
        throw new Error(`Response exceeded max size (${contentLength} bytes).`);
      }

      const reader = res.body?.getReader();
      if (!reader) {
        return { status: res.status, headers: res.headers, finalUrl: safeUrl.toString(), text: '' };
      }

      stage = 'body';
      const chunks: Uint8Array[] = [];
      let total = 0;
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            total += value.byteLength;
            if (total > maxBytes) {
              await reader.cancel();
              throw new Error('Response stream exceeded max allowed bytes.');
            }
            chunks.push(value);
          }
        }
      } catch (readErr: unknown) {
        const elapsedMs = Date.now() - requestStartMs;
        const { code, message } = extractErrorCauseDetails(readErr);
        const isTimeout =
          timedOut ||
          /timeout|timed out|aborted|und_err_body_timeout/i.test(`${code} ${message}`);
        if (isTimeout) {
          throw new Error(
            `Timeout while downloading response body from ${safeUrl.hostname} (${total} bytes, ${elapsedMs}ms)`
          );
        }
        throw readErr;
      }

      const text = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf8');
      return {
        status: res.status,
        headers: res.headers,
        finalUrl: safeUrl.toString(),
        text,
      };
    } finally {
      clearTimeout(timer);
      void stage;
    }
  }
}

export async function resolveGoogleNewsUrl(rawUrl: string): Promise<string> {
  if (!/^https:\/\/news\.google\.com\/(?:rss\/)?articles\//i.test(rawUrl)) {
    return canonicalizeUrl(rawUrl);
  }
  try {
    const page = await safeFetchPublic(rawUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      },
      timeoutMs: 7000,
      maxBytes: 1500 * 1024,
    });

    if (page.finalUrl && !/news\.google\.com/i.test(new URL(page.finalUrl).hostname)) {
      await assertSafePublicUrl(page.finalUrl);
      return canonicalizeUrl(page.finalUrl);
    }

    const directAttr = page.text.match(/data-n-au="([^"]+)"/);
    if (directAttr?.[1]) {
      const decoded = directAttr[1].replace(/&amp;/g, '&');
      await assertSafePublicUrl(decoded);
      return canonicalizeUrl(decoded);
    }

    const dataPMatch = page.text.match(/data-p="([^"]+)"/);
    if (dataPMatch?.[1]) {
      const decodedDataP = dataPMatch[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      const payload = decodedDataP.replace(/^%\.@\./, '["garturlreq",');
      const parsed = JSON.parse(payload) as unknown[];
      const articleId = rawUrl.split('/articles/')[1]?.split('?')[0];
      if (articleId && parsed.length >= 2) {
        const tail = parsed.slice(-2);
        const fReq = JSON.stringify([
          [
            [
              'Fbv4je',
              JSON.stringify([
                'garturlreq',
                [
                  [
                    'en-US',
                    'US',
                    ['FINANCE_TOP_INDICES', 'WEB_TEST_1_0_0'],
                    null,
                    null,
                    1,
                    1,
                    'US:en',
                    null,
                    180,
                    null,
                    null,
                    null,
                    null,
                    null,
                    0,
                    null,
                    null,
                    [1608992183, 723341000],
                  ],
                  'en-US',
                  'US',
                  1,
                  [2, 3, 4, 8],
                  1,
                  0,
                  '655000234',
                  0,
                  0,
                  null,
                  0,
                ],
                articleId,
                ...tail,
              ]),
              null,
              'generic',
            ],
          ],
        ]);

        const batchRes = await safeFetchPublic('https://news.google.com/_/DotsSplashUi/data/batchexecute', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          },
          body: `f.req=${encodeURIComponent(fReq)}`,
          timeoutMs: 7000,
          maxBytes: 512 * 1024,
        });

        const batchLine = batchRes.text
          .split('\n')
          .find((l) => l.includes('Fbv4je') && l.includes('garturlres'));
        if (batchLine) {
          const outer = JSON.parse(batchLine) as unknown[][];
          const innerStr = outer?.[0]?.[2];
          if (typeof innerStr === 'string') {
            const inner = JSON.parse(innerStr) as unknown[];
            const resolved = inner?.[1];
            if (typeof resolved === 'string' && /^https?:\/\//i.test(resolved)) {
              await assertSafePublicUrl(resolved);
              return canonicalizeUrl(resolved);
            }
          }
        }
      }
    }
  } catch {
    // Graceful fallback to Google News URL below
  }
  return canonicalizeUrl(rawUrl);
}

let cachedFirebaseProjectId: string | null = null;

function getFirebaseProjectId(): string {
  if (cachedFirebaseProjectId) return cachedFirebaseProjectId;
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    const raw = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { projectId?: string };
    if (raw.projectId && raw.projectId !== 'remixed-project-id') {
      cachedFirebaseProjectId = raw.projectId;
      return cachedFirebaseProjectId;
    }
  } catch {
    // Ignore missing config file
  }
  cachedFirebaseProjectId = process.env.GOOGLE_CLOUD_PROJECT || '';
  return cachedFirebaseProjectId;
}

export async function verifyFirebaseAuthHeader(
  authHeader: string | undefined
): Promise<{ uid: string; email?: string }> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Authentication required. Please sign in to use headline translation.');
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new Error('Empty authorization token.');
  }

  const projectId = getFirebaseProjectId();
  if (!projectId) {
    throw new Error('Firebase project configuration is unavailable.');
  }

  const app = getApps().length ? getApp() : initializeApp({ projectId });
  const decoded = await getAuth(app).verifyIdToken(token);
  return {
    uid: decoded.uid,
    email: decoded.email,
  };
}

export function verifyHubApiKey(req: Request): { ok: true } | { ok: false; status: number; error: string } {
  const configuredKey = process.env.HUB_API_KEY?.trim();
  if (!configuredKey) {
    return {
      ok: false,
      status: 503,
      error: 'HUB_API_KEY is not configured on the server. Set HUB_API_KEY in environment secrets.',
    };
  }

  const authHeader = req.headers.authorization;
  const headerKey =
    (typeof req.headers['x-api-key'] === 'string' ? req.headers['x-api-key'].trim() : '') ||
    (authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '');

  if (!headerKey) {
    return {
      ok: false,
      status: 401,
      error: 'Missing API key. Pass Authorization: Bearer <HUB_API_KEY> or X-API-Key header.',
    };
  }

  const expectedBuf = Buffer.from(configuredKey, 'utf8');
  const providedBuf = Buffer.from(headerKey, 'utf8');
  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return { ok: false, status: 403, error: 'Invalid API key.' };
  }

  return { ok: true };
}

export function createSlidingWindowRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
}) {
  const hits = new Map<string, number[]>();

  return function checkLimit(key: string): { allowed: true } | { allowed: false; retryAfterSec: number } {
    const now = Date.now();
    const cutoff = now - options.windowMs;
    const prev = (hits.get(key) || []).filter((ts) => ts > cutoff);

    if (prev.length >= options.maxRequests) {
      const oldest = prev[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + options.windowMs - now) / 1000));
      hits.set(key, prev);
      return { allowed: false, retryAfterSec };
    }

    prev.push(now);
    hits.set(key, prev);

    if (hits.size > 5000) {
      for (const [k, stamps] of hits.entries()) {
        if (stamps.every((s) => s <= cutoff)) hits.delete(k);
      }
    }

    return { allowed: true };
  };
}
