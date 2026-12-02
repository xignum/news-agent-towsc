import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEDICATED_WIND_FEED_URL,
  classifyArticleTopics,
  cleanSource,
  determineArticleScope,
  evaluateTaiwanEnergySystemGate,
  evaluateWindGate,
  extractArticleFeatures,
  isOnshoreOnlyArticle,
  normalizeFeedSourceName,
  scoreJapanRelevance,
  scoreKoreaRelevance,
  scoreTaiwanRelevance,
} from '../serverTextUtils.ts';
import {
  backfillStoredArticles,
  getArticlesNeedingEnrichment,
  getHubDb,
  searchArticlesInDb,
  upsertIngestedArticles,
} from '../hubDb.ts';
import { buildHeuristicEntities } from '../hubEnrich.ts';

test('unbounded English substring and homonym false positives are rejected at wind gate', () => {
  const falsePositives = [
    'Norwegian oil giant reports quarterly earnings jump',
    'Historic hotel renovation completes ahead of holiday season',
    'North Face launches waterproof outdoor jacket for winter hikers',
    'Gujerat exports rise sharply in third quarter',
    'Taiwan CTV anchor retires after 25-year broadcast career',
    '其中能源結構調整仍待凝聚社會共識',
    '心中能夠放下焦慮，才是真正的平靜',
    '強烈颱風逼近 蘭嶼風力達12級、排風機故障停擺',
    '統一獅以3-1擊敗中信兄弟奪下關鍵勝利',
    '村上春樹新作將於下月上市 掀起書店搶購潮',
    '안마의자 렌탈 시장 올해 10% 성장 전망',
    '石狩鍋が美味しい季節になりました',
  ];

  for (const headline of falsePositives) {
    assert.equal(
      evaluateWindGate(headline).passed,
      false,
      `Expected false positive to fail wind gate: ${headline}`
    );
  }
});

test('onshore substation for offshore wind passes while pure onshore wind farm is excluded', () => {
  assert.equal(
    isOnshoreOnlyArticle('TECO signs with CIP for the Fengmiao 2 offshore wind onshore substation'),
    false
  );
  assert.equal(
    isOnshoreOnlyArticle('Developer inaugurates 120 MW onshore wind farm in Texas'),
    true
  );
});

test('new Taiwan projects match safely with proper boundaries while ambiguous place names fail', () => {
  const validProjects = [
    '又德離岸風場開發案因履約保證金問題面臨行政契約終止',
    'Youde offshore wind project faces MOEA performance bond dispute',
    '海峽風場一號宣布完成專案融資到位',
    'Hai Xia offshore wind project secures credit facility',
    '竹風離岸風場通過環境部環評初審',
    'Chu-Feng offshore wind farm receives EIA nod in Hsinchu',
    '玉山風場開發商評估浮動式基礎設計',
    '大肚風場推進彰化外海風資源觀測',
    '蔚藍海彰化離岸風電計畫加速海域勘測',
  ];

  for (const title of validProjects) {
    assert.equal(evaluateWindGate(title).passed, true, `Expected valid project to pass: ${title}`);
    assert.ok(
      scoreTaiwanRelevance({ title, source: '經濟日報', summary: '' }) >= 2,
      `Expected Taiwan score >= 2 for: ${title}`
    );
  }

  // Generic homonyms must not match wind projects without wind/offshore markers
  assert.equal(evaluateWindGate('玉山銀行公布第三季獲利新高').passed, false);
  assert.equal(evaluateWindGate('台中大肚山夜景吸引遊客打卡').passed, false);
  assert.equal(evaluateWindGate('台灣海峽氣象預報東北季風增強').passed, false);
});

test('Project Risk & Exits classification and orthogonal event_type inference', () => {
  const cases = [
    {
      title: '森崴能源認列台電二期工程鉅額虧損 淨值轉負遭終止上市下市',
      expectedEvent: 'termination',
      expectedTopic: 'Project Risk & Exits',
    },
    {
      title: 'EDF Renewables files to terminate administrative contract for Taiwan offshore wind',
      expectedEvent: 'termination',
      expectedTopic: 'Project Risk & Exits',
    },
    {
      title: '又德700MW離岸風場因履約保證金延宕面臨終止行政契約',
      expectedEvent: 'termination',
      expectedTopic: 'Project Risk & Exits',
    },
    {
      title: '台電二期離岸風場受海事施工延宕影響 併網時程再度順延',
      expectedEvent: 'delay',
      expectedTopic: 'Project Risk & Exits',
    },
    {
      title: 'Developer announces 25% stake sale divestment in Greater Changhua offshore wind farm',
      expectedEvent: 'divestment',
      expectedTopic: 'Finance & CPPA',
    },
  ] as const;

  for (const c of cases) {
    const topics = classifyArticleTopics(c.title, '', [], { scope: 'offshore_wind' });
    assert.ok(topics.includes(c.expectedTopic), `Expected topic ${c.expectedTopic} in ${topics.join(',')}`);
    const entities = buildHeuristicEntities({
      id: 'test',
      canonicalUrl: 'https://example.com',
      originalUrl: 'https://example.com',
      title: c.title,
      titleEn: null,
      source: '經濟日報',
      summary: '',
      fullText: null,
      contentStatus: 'snippet_only',
      pubDate: new Date().toUTCString(),
      pubMs: Date.now(),
      firstSeenAt: new Date().toISOString(),
      firstSeenMs: Date.now(),
      fetchedAt: new Date().toISOString(),
      language: detectLang(c.title),
      scope: 'offshore_wind',
      topics,
      features: extractArticleFeatures(c.title, '', '經濟日報', topics),
      entities: null,
      sourcePriority: 3,
      embedding: null,
      clusterId: null,
      regions: ['taiwan', 'all'],
      feedUrl: 'https://money.udn.com/rssfeed/news/1001/5591',
      rawPayload: {},
    });
    assert.equal(entities.event_type, c.expectedEvent, `Unexpected event_type for: ${c.title}`);
  }
});

test('FOREIGN_GEO-checked +2 Taiwan publisher rule blocks non-TW publisher bleed and foreign news inflation', () => {
  // Exact publisher end-boundaries prevent US/JP outlets matching TW_PUBLISHER
  assert.equal(
    scoreTaiwanRelevance({
      title: 'Offshore wind supply chain faces turbine bottlenecks',
      source: 'Inside Climate News',
      summary: 'US East Coast projects review costs.',
    }),
    0
  );
  assert.equal(
    scoreTaiwanRelevance({
      title: 'Akita offshore wind port construction advances',
      source: 'Yamagata Shimbun',
      summary: 'Port consortium outlines vessel plan.',
    }),
    0
  );
  assert.equal(
    scoreTaiwanRelevance({
      title: 'Japan Akita offshore wind port construction advances',
      source: 'Yamagata Shimbun',
      summary: 'Japanese consortium outlines vessel plan.',
    }),
    -4
  );

  // Foreign story published by Taiwanese outlet gets penalized & only +1 publisher score (< threshold 2)
  const foreignFromTwPress = scoreTaiwanRelevance(
    {
      title: '德國北海離岸風場宣布完成 500 MW 融資到位',
      source: '經濟日報',
      summary: '歐洲開發商宣布德國海域風電計畫融資完成。',
    },
    { strongGatePassed: true, publisherRegion: 'taiwan' }
  );
  assert.ok(foreignFromTwPress < 2, `Foreign story on TW press scored ${foreignFromTwPress}`);

  // Domestic Taiwan story on Taiwanese outlet with clean Taiwan context gets +2 publisher bonus + entity/geo
  const domesticTwPress = scoreTaiwanRelevance(
    {
      title: '能源署公布離岸風電區塊開發3-3期選商規則草案',
      source: '經濟日報',
      summary: '經濟部說明國產化與併網時程調整。',
    },
    { strongGatePassed: true, publisherRegion: 'taiwan' }
  );
  assert.ok(domesticTwPress >= 5, `Domestic TW story scored ${domesticTwPress}`);
});

test('Taiwan energy_system lane admits nuclear/tariff/AI-power stories while keeping Japan/Korea wind-only', () => {
  const twNuclearTitle = '楊沛為、M.V.拉瑪納／核能不是台灣AI和半導體產業用電需求成長的解方';
  assert.equal(evaluateWindGate(twNuclearTitle).passed, false);
  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: twNuclearTitle,
      source: '公視新聞網 PTS',
      summary: '',
    }),
    true
  );
  const scope = determineArticleScope(twNuclearTitle, false, false);
  assert.equal(scope, 'energy_system');
  const topics = classifyArticleTopics(twNuclearTitle, '', [], { scope });
  assert.ok(topics.includes('Energy Mix & Policy'), `Missing Energy Mix & Policy: ${topics}`);
  assert.ok(topics.includes('Power Market & Grid'), `Missing Power Market & Grid: ${topics}`);
  assert.equal(topics.includes('Finance & CPPA'), false, 'Nuclear AI-demand debate should not hijack Finance & CPPA');

  // Foreign energy_system story must be rejected by Taiwan energy_system gate
  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: 'Japan restarts Kashiwazaki-Kariwa nuclear unit amid rising electricity tariff',
      source: 'Nikkei Asia',
      summary: 'Tokyo Electric Power checks grid demand.',
    }),
    false
  );

  // Solar-only Taiwan story classified into other_renewable
  const twSolar = '經濟部澄清光電案場水質與太陽光電設置規範';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: twSolar, source: '經濟部能源署', summary: '' }),
    true
  );
  assert.equal(determineArticleScope(twSolar, false, false), 'other_renewable');

  // Japan/Korea pure nuclear or solar stories fail evaluateWindGate (no Non-Wind admission on JP/KR)
  assert.equal(evaluateWindGate('체코 원전 시공 공백 최소화 총력…한수원 신규 시공사 선정').passed, false);
  assert.equal(evaluateWindGate('関西大学でペロブスカイト太陽電池を実証導入').passed, false);
  assert.ok(scoreKoreaRelevance({ title: '신안 해상풍력 3단계 단지 착공', source: '전기신문', summary: '' }) >= 2);
  assert.ok(scoreJapanRelevance({ title: '秋田沖洋上風力の運転開始', source: 'Smart Japan', summary: '' }) >= 2);
});

test('Fisheries disputes, subsea cable security resilience, and curtailment signals emit orthogonal event_types and entity features', () => {
  const fishTitle = '彰化區漁會協商離岸風場漁業補償 漁民抗議要求明訂航道機制';
  assert.equal(evaluateWindGate(fishTitle).passed, true);
  const fishTopics = classifyArticleTopics(fishTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(fishTopics.includes('Vessel & Maritime'));
  const fishFeatures = extractArticleFeatures(fishTitle, '', '自由財經', fishTopics);
  assert.ok(fishFeatures.some((f) => f.key === 'entity:fisheries'));
  const fishEnt = buildHeuristicEntities({
    id: 'fish1',
    canonicalUrl: 'https://example.com/fish',
    originalUrl: 'https://example.com/fish',
    title: fishTitle,
    titleEn: null,
    source: '自由財經',
    summary: '',
    fullText: null,
    contentStatus: 'snippet_only',
    pubDate: new Date().toUTCString(),
    pubMs: Date.now(),
    firstSeenAt: new Date().toISOString(),
    firstSeenMs: Date.now(),
    fetchedAt: new Date().toISOString(),
    language: 'zh',
    scope: 'offshore_wind',
    topics: fishTopics,
    features: fishFeatures,
    entities: null,
    sourcePriority: 3,
    embedding: null,
    clusterId: null,
    regions: ['taiwan', 'all'],
    feedUrl: 'https://news.ltn.com.tw/rss/business.xml',
    rawPayload: {},
  });
  assert.equal(fishEnt.event_type, 'fisheries_dispute');

  const cableTitle = '台澎海底電纜斷裂 海巡署攔檢灰色地帶權宜輪強化台灣海纜安全';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: cableTitle, source: '中央社', summary: '' }),
    true
  );
  const cableScope = determineArticleScope(cableTitle, false, evaluateWindGate(cableTitle).passed);
  assert.equal(cableScope, 'energy_system');
  const cableTopics = classifyArticleTopics(cableTitle, '', [], { scope: cableScope });
  assert.ok(cableTopics.includes('Vessel & Maritime') || cableTopics.includes('Power Market & Grid'));
  const cableFeatures = extractArticleFeatures(cableTitle, '', '中央社', cableTopics);
  assert.ok(cableFeatures.some((f) => f.key === 'entity:cable_security'));
  const cableEnt = buildHeuristicEntities({
    id: 'cable1',
    canonicalUrl: 'https://example.com/cable',
    originalUrl: 'https://example.com/cable',
    title: cableTitle,
    titleEn: null,
    source: '中央社',
    summary: '',
    fullText: null,
    contentStatus: 'snippet_only',
    pubDate: new Date().toUTCString(),
    pubMs: Date.now(),
    firstSeenAt: new Date().toISOString(),
    firstSeenMs: Date.now(),
    fetchedAt: new Date().toISOString(),
    language: 'zh',
    scope: cableScope,
    topics: cableTopics,
    features: cableFeatures,
    entities: null,
    sourcePriority: 3,
    embedding: null,
    clusterId: null,
    regions: ['taiwan', 'all'],
    feedUrl: 'https://feeds.feedburner.com/rsscna/finance',
    rawPayload: {},
  });
  assert.equal(cableEnt.event_type, 'security_incident');
  assert.equal(cableEnt.agency, 'Coast Guard Administration (海巡署)');

  const curtailFeatures = extractArticleFeatures(
    'Offshore wind curtailment rises amid grid congestion',
    '',
    'Recharge',
    ['Grid & Storage']
  );
  assert.ok(curtailFeatures.some((f) => f.key === 'entity:curtailment'));
});

test('normalizeFeedSourceName preserves Google News marker even when search query contains TW agency names', () => {
  const gnewsFeedUrl =
    'https://news.google.com/rss/search?q=(%E8%88%AA%E6%B8%AF%E5%B1%80%20OR%20T-REC)%20when:7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant';
  const rawTitle = '(航港局 OR T-REC) when:7d - Google 新聞';
  const normalized = normalizeFeedSourceName(rawTitle, gnewsFeedUrl);
  assert.equal(normalized, rawTitle);
  assert.equal(
    cleanSource(normalized, '浮式風電躉購費率出爐 經濟部預告每度8.4266元 - UDN', gnewsFeedUrl),
    'UDN'
  );
});

test('SQLite backfillStoredArticles upgrades legacy Non-Wind/event_type rows, recovers Google News source, and prunes pre-taxonomy noise', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'towsc-hub-test-'));
  const tmpDbPath = path.join(tmpDir, 'hub.sqlite');
  process.env.HUB_DB_PATH = tmpDbPath;
  const origGemini = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;

  const db = getHubDb();
  const now = Date.now();

  upsertIngestedArticles([
    {
      id: 'art_legacy_tw_energy',
      canonicalUrl: 'https://example.com/tw-tariff',
      originalUrl: 'https://example.com/tw-tariff',
      title: '台灣電價審議會討論台電財務與綠電轉供 - 經濟日報',
      source: 'T-REC 憑證中心',
      summary: '經濟部檢討電價調整方案。',
      pubDate: new Date(now).toUTCString(),
      pubMs: now,
      fetchedAt: new Date(now).toISOString(),
      language: 'zh',
      scope: 'offshore_wind',
      topics: ['Finance & CPPA'],
      features: [],
      sourcePriority: 3,
      regions: ['taiwan', 'all'],
      feedUrl: 'https://news.google.com/rss/search?q=T-REC&hl=zh-TW&gl=TW&ceid=TW:zh-Hant',
      rawPayload: {},
    },
    {
      id: 'art_legacy_kr_nuclear',
      canonicalUrl: 'https://example.com/kr-nuclear',
      originalUrl: 'https://example.com/kr-nuclear',
      title: '체코 원전 시공 공백 최소화 총력…한수원',
      source: '전기신문',
      summary: '원전 수출 확대.',
      pubDate: new Date(now).toUTCString(),
      pubMs: now,
      fetchedAt: new Date(now).toISOString(),
      language: 'ko',
      scope: 'offshore_wind',
      topics: ['Government & Policy'],
      features: [],
      sourcePriority: 3,
      regions: ['korea', 'all'],
      feedUrl: 'https://www.electimes.com/rss/allArticle.xml',
      rawPayload: {},
    },
  ]);

  // Inject legacy Non-Wind topic + legacy event_type string directly into SQLite
  db.prepare(
    `UPDATE articles SET topics_json = '["Non-Wind"]', entities_json = '{"project":null,"developer":"Taipower","agency":"MOEA","country":"Taiwan","event_type":"policy","confidence":0.9}' WHERE id = 'art_legacy_tw_energy'`
  ).run();

  const stats = backfillStoredArticles();
  assert.equal(stats.removedStaleNoise, 1);
  assert.equal(stats.resetLegacyEntities, 1);
  assert.equal(stats.updatedRows, 1);

  const needing = getArticlesNeedingEnrichment(10);
  assert.ok(needing.some((a) => a.id === 'art_legacy_tw_energy'));

  const found = searchArticlesInDb({ query: '電價', days: 7, limit: 10 });
  assert.equal(found.length, 1);
  assert.equal(found[0].source, '經濟日報');
  assert.equal(found[0].scope, 'energy_system');
  assert.ok(found[0].topics.includes('Power Market & Grid'));
  assert.equal((found[0].topics as string[]).includes('Non-Wind'), false);

  if (origGemini !== undefined) process.env.GEMINI_API_KEY = origGemini;
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('2026 offshore wind & energy keywords pass with proper context guards while Windfair non-wind is gated', () => {
  // Positive 2026 wind keywords & regional scoring
  const flowraTitle = 'FLOWRA advances floating offshore wind mooring standards in Japan';
  assert.equal(evaluateWindGate(flowraTitle).passed, true);
  assert.ok(classifyArticleTopics(flowraTitle, '', [], { scope: 'offshore_wind' }).includes('Floating Wind'));
  assert.ok(scoreJapanRelevance({ title: flowraTitle, source: 'Smart Japan', summary: '' }) >= 3);

  const ukAr8Title = 'UK launches Allocation Round 8 with Clean Industry Bonus for offshore wind';
  assert.equal(evaluateWindGate(ukAr8Title).passed, true);
  assert.ok(classifyArticleTopics(ukAr8Title, '', [], { scope: 'offshore_wind' }).includes('Tenders & Permitting'));

  const chujaTitle = '추자 해상풍력 사업 추진…제주 해역 환경영향평가 착수';
  assert.equal(evaluateWindGate(chujaTitle).passed, true);
  assert.ok(scoreKoreaRelevance({ title: chujaTitle, source: '전기신문', summary: '' }) >= 3);

  const tw2026Title = '台亞風能推進海廣風場開發 TOWIA呼籲台智電加速小額綠電配套';
  assert.equal(evaluateWindGate(tw2026Title).passed, true);
  assert.ok(scoreTaiwanRelevance({ title: tw2026Title, source: '經濟日報', summary: '' }) >= 5);
  const tw2026Feats = extractArticleFeatures(tw2026Title, '', '經濟日報', ['Wind Farm Update']);
  assert.ok(tw2026Feats.some((f) => f.key === 'entity:taiya'));
  assert.ok(tw2026Feats.some((f) => f.key === 'entity:towia'));
  assert.ok(tw2026Feats.some((f) => f.key === 'entity:tsee'));

  const cadelerTitle = 'Cadeler installs monopile transition piece at Greater Changhua offshore wind farm';
  assert.equal(evaluateWindGate(cadelerTitle).passed, true);
  const cadTopics = classifyArticleTopics(cadelerTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(cadTopics.includes('Vessel & Maritime'));
  assert.ok(cadTopics.includes('Supply Chain & Contracts'));

  // Negative checks: ambiguous acronyms/entities without WIND_CONTEXT must fail wind gate
  const ambiguousNoContext = [
    'Vard delivers luxury expedition cruise ship in Norway',
    'LS Cable expands EV battery busbar plant in US',
    'SRE quarterly corporate earnings beat expectations',
    'MCEE hosts regional climate ministerial summit',
    'Chuja island ferry schedule updated for summer tourists',
    'TSEE announces corporate governance board reshuffle',
    'Mexico creates Latin America first national financing programme for clean freight',
  ];
  for (const title of ambiguousNoContext) {
    assert.equal(
      evaluateWindGate(title).passed,
      false,
      `Expected ambiguous/non-wind headline to fail wind gate: ${title}`
    );
  }

  // Windfair is no longer treated as an unconditional dedicated wind feed URL
  assert.equal(DEDICATED_WIND_FEED_URL.test('https://w3.windfair.net/wind-energy/news.rss'), false);

  // Energy Mix & Policy / Power Market & Grid 2026 Taiwan keywords
  const twMixTitle = '立院三讀核管法延役條例 經濟部同步推進混燒生質能與屋頂型光電因應AI用電需求成長';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: twMixTitle, source: '中央社', summary: '' }),
    true
  );
  const twMixTopics = classifyArticleTopics(twMixTitle, '', [], { scope: 'energy_system' });
  assert.ok(twMixTopics.includes('Energy Mix & Policy'));
  assert.ok(twMixTopics.includes('Power Market & Grid'));

  const twGridTitle = '台電強韌電網與光儲合一上路 dReg輔助服務調頻備轉穩定供電';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: twGridTitle, source: '經濟日報', summary: '' }),
    true
  );
  const twGridTopics = classifyArticleTopics(twGridTitle, '', [], { scope: 'energy_system' });
  assert.ok(twGridTopics.includes('Grid & Storage'));
});

function detectLang(s: string): 'en' | 'zh' | 'ja' | 'ko' {
  if (/[\uac00-\ud7af]/.test(s)) return 'ko';
  if (/[\u3040-\u30ff]/.test(s)) return 'ja';
  if (/[\u4e00-\u9fa5]/.test(s)) return 'zh';
  return 'en';
}
