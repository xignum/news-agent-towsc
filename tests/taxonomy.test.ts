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
  evaluateApacEnergySystemGate,
  evaluateChinaEnergySystemGate,
  evaluateJapanEnergySystemGate,
  evaluateKoreaEnergySystemGate,
  evaluateTaiwanEnergySystemGate,
  evaluateWindGate,
  extractArticleFeatures,
  isOnshoreOnlyArticle,
  normalizeFeedSourceName,
  normalizeSocialPostTitleAndSummary,
  scoreApacRelevance,
  scoreChinaRelevance,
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
import { ALL_FEEDS, googleNewsRss } from '../hubIngest.ts';
import { buildMasterSourcesCatalog } from '../serverSources.ts';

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

  // Japan/Korea pure Czech nuclear export or un-localized solar fails wind & JP/KR energy-system gates
  assert.equal(evaluateWindGate('체코 원전 시공 공백 최소화 총력…한수원 신규 시공사 선정').passed, false);
  assert.equal(
    evaluateKoreaEnergySystemGate({
      title: '체코 원전 시공 공백 최소화 총력…한수원 신규 시공사 선정',
      source: '전기신문',
      summary: '원전 수출 확대.',
    }),
    false
  );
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
    {
      id: 'art_legacy_jp_energy',
      canonicalUrl: 'https://example.com/jp-gx-ets',
      originalUrl: 'https://example.com/jp-gx-ets',
      title: '経産省、GX-ETS排出量取引と系統増強の次期計画を発表',
      source: 'Smart Japan',
      summary: 'OCCTOの連系線整備を推進。',
      pubDate: new Date(now).toUTCString(),
      pubMs: now,
      fetchedAt: new Date(now).toISOString(),
      language: 'ja',
      scope: 'offshore_wind',
      topics: ['Government & Policy'],
      features: [],
      sourcePriority: 3,
      regions: ['japan', 'all'],
      feedUrl: 'https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml',
      rawPayload: {},
    },
    {
      id: 'art_legacy_kr_energy',
      canonicalUrl: 'https://example.com/kr-chps',
      originalUrl: 'https://example.com/kr-chps',
      title: '기후에너지환경부, K-ETS 배출권거래제 및 CHPS 청정수소 입찰 공고',
      source: '전기신문',
      summary: 'KPX 전력시장 계통연계 확대.',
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
    {
      id: 'art_legacy_cn_energy',
      canonicalUrl: 'https://example.com/cn-uhv',
      originalUrl: 'https://example.com/cn-uhv',
      title: '国家能源局推动绿证交易与特高压新能源消纳 - 新华网',
      source: '新华网',
      summary: '国家电网加快特高压输电工程建设。',
      pubDate: new Date(now).toUTCString(),
      pubMs: now,
      fetchedAt: new Date(now).toISOString(),
      language: 'zh',
      scope: 'offshore_wind',
      topics: ['Government & Policy'],
      features: [],
      sourcePriority: 2,
      regions: ['china', 'all'],
      feedUrl: 'https://news.google.com/rss/search?q=nea&hl=zh-CN&gl=CN&ceid=CN:zh-Hans',
      rawPayload: {},
    },
    {
      id: 'art_legacy_social_fb',
      canonicalUrl: 'https://www.facebook.com/hailong/posts/123456',
      originalUrl: 'https://www.facebook.com/hailong/posts/123456',
      title:
        '🎉【海龍離岸風場重要里程碑】今日我們正式完成首座水下基礎與風機安裝作業，感謝所有海事工程團隊與本土供應鏈夥伴的努力！更多現場照片請見下方連結。 #離岸風電 #海龍風場 - Facebook',
      source: 'Facebook',
      summary: 'No summary available.',
      pubDate: new Date(now).toUTCString(),
      pubMs: now,
      fetchedAt: new Date(now).toISOString(),
      language: 'zh',
      scope: 'offshore_wind',
      topics: ['Wind Farm Update'],
      features: [],
      sourcePriority: 2,
      regions: ['taiwan', 'all'],
      feedUrl: 'https://news.google.com/rss/search?q=facebook',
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
  assert.equal(stats.updatedRows, 5);

  const needing = getArticlesNeedingEnrichment(10);
  assert.ok(needing.some((a) => a.id === 'art_legacy_tw_energy'));

  const found = searchArticlesInDb({ query: '電價', days: 7, limit: 10 });
  assert.equal(found.length, 1);
  assert.equal(found[0].source, '經濟日報');
  assert.equal(found[0].scope, 'energy_system');
  assert.ok(found[0].topics.includes('Power Market & Grid'));
  assert.equal((found[0].topics as string[]).includes('Non-Wind'), false);

  const foundCn = searchArticlesInDb({ query: '绿证', region: 'china', days: 7, limit: 10 });
  assert.equal(foundCn.length, 1);
  assert.equal(foundCn[0].scope, 'energy_system');

  const foundJp = searchArticlesInDb({ query: 'GX-ETS', days: 7, limit: 10 });
  assert.equal(foundJp.length, 1);
  assert.equal(foundJp[0].scope, 'energy_system');

  const foundKr = searchArticlesInDb({ query: 'CHPS', days: 7, limit: 10 });
  assert.equal(foundKr.length, 1);
  assert.equal(foundKr[0].scope, 'energy_system');

  const foundSocial = searchArticlesInDb({ query: '海龍離岸風場', days: 7, limit: 10 });
  assert.equal(foundSocial.length, 1);
  assert.equal(foundSocial[0].title, '【海龍離岸風場重要里程碑】');
  assert.ok(foundSocial[0].summary.includes('首座水下基礎與風機安裝作業'));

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

test('Safety & Incidents, Security/Legal/Trade, Decommissioning/Circularity, and Environment/Ecology tags and guards', () => {
  // 1. Safety & Incidents
  const safetyTitle = 'Offshore wind turbine blade failure triggers exclusion zone and root cause investigation';
  assert.equal(evaluateWindGate(safetyTitle).passed, true);
  const safetyTopics = classifyArticleTopics(safetyTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(safetyTopics.includes('Safety & Incidents'));
  assert.equal(safetyTopics.includes('Decommissioning & Circularity'), false);

  const fireflyTitle = 'Equinor Bandibuli Firefly floating offshore wind project prepares bid';
  assert.equal(evaluateWindGate(fireflyTitle).passed, true);
  const fireflyTopics = classifyArticleTopics(fireflyTitle, '', [], { scope: 'offshore_wind' });
  assert.equal(fireflyTopics.includes('Safety & Incidents'), false, 'Firefly should not match \\bfire\\b');

  const surveyTitle = 'Offshore wind supply chain 市場調查報告分析明年展望';
  const surveyTopics = classifyArticleTopics(surveyTitle, '', [], { scope: 'offshore_wind' });
  assert.equal(surveyTopics.includes('Safety & Incidents'), false, 'Generic 市場調查 should not match Safety & Incidents');

  // 2. Security, Legal & Trade (plus Mingyang context weighting)
  const wtoTitle = 'EU initiates WTO dispute over Taiwan offshore wind local content rules under NZIA';
  assert.equal(evaluateWindGate(wtoTitle).passed, true);
  const wtoTopics = classifyArticleTopics(wtoTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(wtoTopics.includes('Security, Legal & Trade'));

  const mingyangSecTitle = 'UK launches national security review into Mingyang offshore wind turbine remote access';
  const mingyangSecTopics = classifyArticleTopics(mingyangSecTitle, '', [], { scope: 'offshore_wind' });
  assert.equal(mingyangSecTopics[0], 'Security, Legal & Trade');

  const mingyangOemTitle = 'Mingyang unveils 20 MW offshore wind turbine prototype in shipyard assembly';
  const mingyangOemTopics = classifyArticleTopics(mingyangOemTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(mingyangOemTopics.includes('Supply Chain & Contracts'));

  // 3. Decommissioning & Circularity
  const recycleTitle = '上緯EzCiclo可回收樹脂助力台灣風機葉片回收與微波熱裂解循環經濟';
  assert.equal(evaluateWindGate(recycleTitle).passed, true);
  const recycleTopics = classifyArticleTopics(recycleTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(recycleTopics.includes('Decommissioning & Circularity'));
  assert.equal(recycleTopics.includes('Safety & Incidents'), false);

  // 4. Environment & Ecology
  const dolphinTitle = '海保署針對離岸風場打樁水下噪音與中華白海豚生態累積影響評估展開審查';
  assert.equal(evaluateWindGate(dolphinTitle).passed, true);
  const dolphinTopics = classifyArticleTopics(dolphinTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(dolphinTopics.includes('Environment & Ecology'));

  const shipStranding = '貨輪遭遇風浪於彰化外海擱淺 航港局啟動海上應變';
  const shipTopics = classifyArticleTopics(shipStranding, '', [], { scope: 'offshore_wind' });
  assert.equal(shipTopics.includes('Environment & Ecology'), false, 'Non-cetacean ship stranding should not hijack Ecology');
});

test('Corporate M&A, Japan/Korea process-level terms, Solar/Geothermal guards, and Other APAC lane', () => {
  // Corporate M&A & Cathay Life divestment
  const cathayTitle = 'Ørsted divestment: sells 50% stake in Greater Changhua offshore wind farm to Cathay Life 國泰人壽';
  assert.equal(evaluateWindGate(cathayTitle).passed, true);
  const cathayTopics = classifyArticleTopics(cathayTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(cathayTopics.includes('Finance & CPPA'));

  const maEnt = buildHeuristicEntities({
    id: 'ma1',
    canonicalUrl: 'https://example.com/ma',
    originalUrl: 'https://example.com/ma',
    title: 'EU grants merger clearance for BCFR DeepOcean offshore wind joint venture',
    titleEn: null,
    source: 'Recharge',
    summary: '',
    fullText: null,
    contentStatus: 'snippet_only',
    pubDate: new Date().toUTCString(),
    pubMs: Date.now(),
    firstSeenAt: new Date().toISOString(),
    firstSeenMs: Date.now(),
    fetchedAt: new Date().toISOString(),
    language: 'en',
    scope: 'offshore_wind',
    topics: ['Finance & CPPA'],
    features: [],
    entities: null,
    sourcePriority: 3,
    embedding: null,
    clusterId: null,
    regions: ['global', 'all'],
    feedUrl: 'https://services.rechargenews.com/api/feed/rss',
    rawPayload: {},
  });
  assert.equal(maEnt.event_type, 'corporate_ma');

  // Japan & Korea process-level keywords require wind context
  assert.equal(evaluateWindGate('再エネ海域利用法改正でEEZ洋上風力の再公募評価方式を見直し').passed, true);
  assert.equal(evaluateWindGate('公共工事の入札における価格点と評価方式の改定').passed, false);
  assert.equal(evaluateWindGate('해상풍력 특별법 시행 및 2035년 55GW 중기계획 공공주도 25년 고정가격계약 검토').passed, true);
  assert.equal(evaluateWindGate('정부 디지털 중기계획 및 25년 장기 임대주택 공급 발표').passed, false);

  // Taiwan Rounds, Solar & Geothermal guards
  assert.equal(evaluateWindGate('經濟部公布離岸風電3-3期容量分配結果 浮動式示範恢復躉購費率').passed, true);
  assert.equal(evaluateWindGate('遠景能源公布陸上儲能系統新品').passed, false);
  assert.equal(evaluateWindGate('經濟部發布2039離岸風電遠景與區塊開發路徑圖').passed, true);

  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: '經濟部檢討532配比與31.2 GW太陽光電目標 研議農地光電禁建與水面型光電',
      source: '中央社',
      summary: '',
    }),
    true
  );
  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: '友達光電與群創光電面板出貨回溫 光電族群領漲台股',
      source: '經濟日報',
      summary: '',
    }),
    false
  );
  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: '中油與豐宇綠能推進土場深層地熱井鑽探 探索增強型地熱EGS商轉',
      source: '經濟日報',
      summary: '',
    }),
    true
  );
  assert.equal(
    evaluateTaiwanEnergySystemGate({
      title: '台北圓山飯店舉辦端午美食展 中油宣布下週汽油調降',
      source: '自由財經',
      summary: '',
    }),
    false
  );

  // Other APAC scoring & energy_system gate
  assert.equal(evaluateWindGate('Australia launches Gippsland offshore wind auction near Star of the South').passed, true);
  assert.ok(
    scoreApacRelevance({
      title: 'Australia launches Gippsland offshore wind auction near Star of the South',
      source: 'Recharge',
      summary: '',
    }) >= 5
  );
  assert.equal(evaluateWindGate('Philippines DOE puts GEA-5 offshore wind auction on indefinite hold').passed, true);
  assert.ok(
    scoreApacRelevance({
      title: 'Philippines DOE puts GEA-5 offshore wind auction on indefinite hold',
      source: 'OffshoreWIND.biz',
      summary: '',
    }) >= 3
  );
  assert.equal(
    evaluateApacEnergySystemGate({
      title: 'Singapore EMA advances 6 GW low-carbon power imports via Sun Cable and ASEAN Power Grid',
      source: 'Nikkei Asia',
      summary: '',
    }),
    true
  );
  assert.ok(
    scoreApacRelevance(
      {
        title: 'Singapore EMA advances 6 GW low-carbon power imports via Sun Cable and ASEAN Power Grid',
        source: 'Nikkei Asia',
        summary: '',
      },
      { energySystemMatched: true }
    ) >= 4
  );
  assert.ok(
    scoreApacRelevance({
      title: 'Taiwan MOEA announces Greater Changhua offshore wind grid milestone',
      source: 'Focus Taiwan',
      summary: '',
    }) < 2
  );
});

test('Categories #6-#10: Carbon pricing, critical minerals/tariffs, hydrogen/CCUS, typhoon resilience, and workforce/GWO', () => {
  // #6 Carbon pricing (TW, JP, KR + Article 9 CBAM + negative Czech guard)
  const twCarbonTitle = '環境部研議TW-ETS總量管制與排放交易 自主減量計畫高碳洩漏風險企業享優惠費率';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: twCarbonTitle, source: '經濟日報', summary: '' }),
    true
  );
  const twCarbonTopics = classifyArticleTopics(twCarbonTitle, '', [], { scope: 'energy_system' });
  assert.ok(twCarbonTopics.includes('Energy Mix & Policy'));
  const twCarbonFeats = extractArticleFeatures(twCarbonTitle, '', '經濟日報', twCarbonTopics);
  assert.ok(twCarbonFeats.some((f) => f.key === 'entity:carbon_pricing'));

  const twCbamArticle9 = 'Taiwan exporters review EU CBAM Article 9 carbon price deduction rules with MOEA';
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: twCbamArticle9, source: 'Taipei Times', summary: '' }),
    true
  );

  const jpCarbonTitle = '経産省、GX-ETS排出量取引とGX経済移行債のカーボンプライシング制度案を提示';
  assert.equal(
    evaluateJapanEnergySystemGate({ title: jpCarbonTitle, source: 'Smart Japan', summary: '' }),
    true
  );
  assert.ok(
    scoreJapanRelevance(
      { title: jpCarbonTitle, source: 'Smart Japan', summary: '' },
      { energySystemMatched: true }
    ) >= 2
  );

  const krCarbonTitle = '기후에너지환경부, K-ETS 배출권거래제 유상할당 확대 및 탄소국경조정제도 대응 발표';
  assert.equal(
    evaluateKoreaEnergySystemGate({ title: krCarbonTitle, source: '전기신문', summary: '' }),
    true
  );
  assert.ok(
    scoreKoreaRelevance(
      { title: krCarbonTitle, source: '전기신문', summary: '' },
      { energySystemMatched: true }
    ) >= 2
  );

  // #7 Critical minerals, rare earths, permanent magnets & tariffs
  const mineralsTitle =
    'EU CRMA and Section 232 tariffs target NdFeB permanent magnets for offshore wind turbines amid FEOC export controls';
  assert.equal(evaluateWindGate(mineralsTitle).passed, true);
  const mineralsTopics = classifyArticleTopics(mineralsTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(mineralsTopics.includes('Security, Legal & Trade'));
  const mineralsFeats = extractArticleFeatures(mineralsTitle, '', 'Recharge', mineralsTopics);
  assert.ok(mineralsFeats.some((f) => f.key === 'entity:critical_minerals'));
  const mineralsEnt = buildHeuristicEntities({
    id: 'minerals1',
    canonicalUrl: 'https://example.com/minerals',
    originalUrl: 'https://example.com/minerals',
    title: mineralsTitle,
    titleEn: null,
    source: 'Recharge',
    summary: '',
    fullText: null,
    contentStatus: 'snippet_only',
    pubDate: new Date().toUTCString(),
    pubMs: Date.now(),
    firstSeenAt: new Date().toISOString(),
    firstSeenMs: Date.now(),
    fetchedAt: new Date().toISOString(),
    language: 'en',
    scope: 'offshore_wind',
    topics: mineralsTopics,
    features: mineralsFeats,
    entities: null,
    sourcePriority: 3,
    embedding: null,
    clusterId: null,
    regions: ['global', 'all'],
    feedUrl: 'https://services.rechargenews.com/api/feed/rss',
    rawPayload: {},
  });
  assert.equal(mineralsEnt.event_type, 'legal_dispute');

  // EV rare earths without wind context must not pass Wind Gate
  assert.equal(
    evaluateWindGate('EV battery maker expands NdFeB rare earth magnet plant for electric cars').passed,
    false
  );

  // #8 Hydrogen, ammonia & CCUS (plus Tailwind CSS guard)
  const twH2Title = '經濟部推動離岸風電製氫專區與PtX再生甲醇及CCUS碳封存示範';
  assert.equal(evaluateWindGate(twH2Title).passed, true);
  assert.ok(
    extractArticleFeatures(twH2Title, '', '經濟日報', ['Energy Mix & Policy']).some(
      (f) => f.key === 'entity:hydrogen_ccus'
    )
  );

  const jpH2Title = '経産省、水素基本戦略に基づくアンモニア混焼とCCS回収実証を支援';
  assert.equal(
    evaluateJapanEnergySystemGate({ title: jpH2Title, source: '日経xTECH', summary: '' }),
    true
  );
  assert.ok(
    extractArticleFeatures(jpH2Title, '', '日経xTECH', ['Energy Mix & Policy']).some(
      (f) => f.key === 'entity:hydrogen_ccus'
    )
  );

  const krH2Title = '산업부, CHPS 청정수소 발전 입찰 및 암모니아 혼소·탄소포집 로드맵 공개';
  assert.equal(
    evaluateKoreaEnergySystemGate({ title: krH2Title, source: '전기신문', summary: '' }),
    true
  );
  assert.ok(
    extractArticleFeatures(krH2Title, '', '전기신문', ['Energy Mix & Policy']).some(
      (f) => f.key === 'entity:hydrogen_ccus'
    )
  );

  // CSS lookahead guard: "CSS" in web development must NOT trigger CCS / hydrogen_ccus
  const cssNoise = 'Tailwind CSS grid layout tutorial for responsive web design';
  assert.equal(evaluateWindGate(cssNoise).passed, false);
  assert.equal(
    evaluateTaiwanEnergySystemGate({ title: cssNoise, source: 'TechNews', summary: '' }),
    false
  );
  assert.equal(
    evaluateJapanEnergySystemGate({ title: cssNoise, source: 'Smart Japan', summary: '' }),
    false
  );
  assert.equal(
    evaluateKoreaEnergySystemGate({ title: cssNoise, source: '전기신문', summary: '' }),
    false
  );
  assert.equal(
    extractArticleFeatures(cssNoise, '', 'TechNews', []).some((f) => f.key === 'entity:hydrogen_ccus'),
    false
  );

  // #9 Typhoon engineering resilience vs storm noise
  const typhoonEngTitle = 'Vestas V236通過IEC Class T耐颱認證 強化台灣離岸風機抗颱順槳設計';
  assert.equal(evaluateWindGate(typhoonEngTitle).passed, true);
  assert.ok(
    extractArticleFeatures(typhoonEngTitle, '', '經濟日報', ['Wind Farm Update']).some(
      (f) => f.key === 'entity:typhoon_resilience'
    )
  );
  assert.equal(evaluateWindGate('強烈颱風逼近 蘭嶼風力達12級、排風機故障停擺').passed, false);

  // #10 Workforce, GWO, TIWTC, NKUST & bounded LCR
  assert.equal(
    evaluateWindGate('TIWTC與高科大NKUST啟動海事GWO sea survival與working at heights訓練因應船員荒').passed,
    false
  );
  const workforceTitle =
    'TIWTC與高科大NKUST啟動離岸風電GWO sea survival與working at heights訓練因應海事人員船員荒';
  assert.equal(evaluateWindGate(workforceTitle).passed, true);
  const wfFeats = extractArticleFeatures(workforceTitle, '', '中央社', ['Government & Policy']);
  assert.ok(wfFeats.some((f) => f.key === 'entity:workforce_gwo'));

  const lcrTitle = 'UK offshore wind LCR local content requirement boosts Tier-1 supplier talent pipeline';
  assert.equal(evaluateWindGate(lcrTitle).passed, true);
  assert.equal(
    evaluateWindGate('Central bank updates LCR banking liquidity ratio for commercial lenders').passed,
    false
  );
});

test('normalizeSocialPostTitleAndSummary turns long LinkedIn/Facebook RSS titles into crisp headlines + summaries', () => {
  const longFbTitle =
    '🌊⚡ Offshore wind construction milestone reached in Greater Changhua today! Our offshore installation vessel completed the 30th jacket foundation installation ahead of schedule despite strong winter monsoon swells. Special thanks to our maritime engineers and local supply chain partners across Taichung Port. #OffshoreWind #TaiwanWind - Facebook';
  const fbRes = normalizeSocialPostTitleAndSummary(longFbTitle, 'No summary available.', 'Facebook');
  assert.ok(fbRes.title.length <= 125, `Expected <=125 chars, got ${fbRes.title.length}`);
  assert.equal(fbRes.title.includes('Offshore wind construction milestone reached in Greater Changhua today!'), true);
  assert.ok(fbRes.summary.includes('30th jacket foundation installation'));

  const bracketedLinkedInTitle =
    'WindTAIWAN 離岸風電觀察： 【經濟部啟動3-3期選商規則座談會】 今日產業協會與開發商共同討論國產化彈性與併網時程配套措施，預計年底前公布細節。 - LinkedIn';
  const liRes = normalizeSocialPostTitleAndSummary(bracketedLinkedInTitle, '', 'LinkedIn');
  assert.equal(liRes.title, '【經濟部啟動3-3期選商規則座談會】');
  assert.ok(liRes.summary.includes('國產化彈性與併網時程'));

  const normalRes = normalizeSocialPostTitleAndSummary(
    '經濟部公布3-3期選商規則 - 經濟日報',
    '經濟部說明細節。',
    '經濟日報'
  );
  assert.equal(normalRes.title, '經濟部公布3-3期選商規則 - 經濟日報');
  assert.equal(normalRes.summary, '經濟部說明細節。');
});

test('master source catalog syncs 1:1 with ALL_FEEDS and covers every spreadsheet URL and social profile', () => {
  const catalog = buildMasterSourcesCatalog(googleNewsRss);
  const feedRows = catalog.filter((r) => r.kind === 'feed');
  const feedUrls = new Set(feedRows.map((r) => r.links));
  const ingestSet = new Set(ALL_FEEDS);

  assert.equal(feedUrls.size, ALL_FEEDS.length);
  for (const u of ALL_FEEDS) {
    assert.ok(feedUrls.has(u), `Missing ALL_FEEDS URL in serverSources catalog: ${u}`);
  }
  for (const u of feedUrls) {
    assert.ok(ingestSet.has(u), `Catalog feed missing from ALL_FEEDS: ${u}`);
  }

  const normalizeHostPath = (raw: string) => {
    const u = new URL(raw);
    return `${u.hostname.replace(/^www\./, '')}${u.pathname.replace(/\/+$/, '')}${u.search}`.toLowerCase();
  };

  const catalogNormalized = new Set(catalog.map((r) => normalizeHostPath(r.links)));
  const catalogHosts = new Set(
    catalog.map((r) => new URL(r.links).hostname.replace(/^www\./, '').toLowerCase())
  );

  // Zero duplicate normalized URLs inside catalog
  assert.equal(catalogNormalized.size, catalog.length);

  const requiredSpreadsheetUrls = [
    // 台灣刊物 & 台灣智庫
    'https://www.ctci.org.tw/', 'https://www.ciche.org.tw/', 'https://www.tier.org.tw/',
    'https://www.tsoe.org.tw/', 'https://www.teff.org.tw/', 'https://www.energypark.org.tw/',
    'https://www.geotech.org.tw/', 'https://www.ncku.edu.tw/', 'https://www.airitilibrary.com/',
    'https://energymagazine.tw/', 'https://www.esoe.ntu.edu.tw/', 'https://www.ntou.edu.tw/',
    'https://www.ncree.org/', 'https://www.narlabs.org.tw/', 'https://www.ntu.edu.tw/',
    'https://www.itri.org.tw/', 'https://www.cier.edu.tw/', 'https://rsprc.ntu.edu.tw/',
    'https://www.tri.org.tw/', 'https://www.mirdc.org.tw/', 'https://www.nepii.tw/',
    // 台灣供應鏈 + 船舶 + 金融平台 + 結構 + 水下 + 服務
    'https://www.tatung.com/', 'https://www.tai-i.com.tw/', 'https://www.pewc.com.tw/',
    'https://www.deltaww.com/', 'https://www.ceci.com.tw/', 'https://www.allis.com.tw/',
    'https://www.global.toshiba/ww/products-solutions/energy.html', 'https://www.se.com/',
    'https://www.starenergy.com.tw/', 'https://www.fujielectric.com/', 'https://www.walsinenergy.com/',
    'https://www.ruentex.com.tw/', 'https://global.abb/', 'https://www.cgglobal.com/',
    'https://www.ctci.com/', 'https://www.eaton.com/', 'https://www.hyundai-electric.com/',
    'https://www.hitachienergy.com/', 'https://www.hitachi-ies.com/', 'https://www.lscns.com/',
    'https://www.ls-electric.com/', 'https://www.marketech.com.tw/', 'https://www.mitsubishielectric.com/',
    'https://www.nkt.com/', 'https://www.sgb-smit.com/', 'https://www.siemens-energy.com/',
    'https://www.seec.com.tw/', 'https://www.tewc.com.tw/', 'https://www.chem.com.tw/',
    'https://www.taipower.com.tw/', 'https://www.teco.com.tw/', 'https://www.fortune.com.tw/',
    'https://www.walsin.com/', 'https://www.jongshyn.com.tw/', 'https://www.csbcnet.com.tw/',
    'https://www.cdwe.com.tw/', 'https://www.twport.com.tw/', 'https://www.dfo.com.tw/',
    'https://www.crclass.org/', 'https://www.imo.org/', 'https://www.iog-tw.com/',
    'https://boskalis.com/', 'https://www.clarksons.com/', 'https://www.deme-group.com/',
    'https://www.equasis.org/', 'https://www.jandenul.com/', 'https://www.marinetraffic.com/',
    'https://www.seaway7.com/', 'https://www.ship-technology.com/', 'https://splash247.com/feed/',
    'https://www.vanoord.com/', 'https://www.vesselfinder.com/', 'https://www.vesselsvalue.com/',
    'https://mops.twse.com.tw/', 'https://www.twse.com.tw/', 'https://statementdog.com/',
    'https://www.tpex.org.tw/', 'https://goodinfo.tw/', 'https://www.tradingview.com/',
    'https://www.tienli.com.tw/', 'https://www.cswind.com/', 'https://www.gevernova.com/',
    'https://www.siemensgamesa.com/', 'https://www.vestas.com/', 'https://www.centurywind.com.tw/',
    'https://www.fhi.com.tw/', 'https://www.dwtek.com/', 'https://www.pde-offshore.com/',
    'http://www.seatrench.com', 'https://www.fugro.com/', 'https://www.dragon-geosciences.com/',
    'https://oceaninfinity.com/', 'https://www.oeg.group/', 'https://www.subsea7.com/',
    'https://www.technipfmc.com/', 'https://www.dwtglobal.com/',
    // 台灣協會 & 政府 & 融資 & 標案 & 環評
    'https://www.twnwea.org.tw/', 'https://www.teema.org.tw/', 'https://www.tami.org.tw/',
    'https://www.tsiia.org.tw/', 'https://www.smartgrid.org.tw/', 'https://www.towia.org/',
    'https://iho.int/', 'https://www.isope.org/', 'https://www.fig.net/',
    'https://www.gesa.org.tw/', 'https://twindma.com/',
    'https://www.oca.gov.tw/ch/home.jsp?id=517&parentpath=0,295,505',
    'https://www.bsmi.gov.tw/wSite/mp?mp=1', 'https://windpower.geologycloud.tw/',
    'https://www.cbc.gov.tw/', 'https://www.nlia.org.tw/', 'https://www.ba.org.tw/',
    'https://www.tabf.org.tw/', 'https://www.fsc.gov.tw/',
    'https://www.pcc.gov.tw/', 'https://web.pcc.gov.tw/', 'https://tenders.insightarise.com/',
    'https://opendata.cwa.gov.tw/', 'https://www.oca.gov.tw/', 'https://www.namr.gov.tw/',
    'https://nodass.namr.gov.tw/', 'https://www.fa.gov.tw/', 'https://eiadoc.moenv.gov.tw/eiaforum',
    'https://env.moenv.gov.tw/',
    // 台灣媒體 (all new + core existing)
    'https://www.cdns.com.tw/rss', 'https://www.taisounds.com/', 'https://www.tssdnews.com.tw/',
    'https://news.ebc.net.tw/', 'https://www.businessweekly.com.tw/', 'https://www.marine.org.tw/',
    'https://opinion.cw.com.tw/', 'https://csr.cw.com.tw/', 'https://www.energytaiwan.com.tw/',
    'https://www.windenergy-asia.com/', 'https://e-info.org.tw/', 'https://www.cw.com.tw/',
    'https://www.businesstoday.com.tw/',
    // 台灣離岸風場 + CPPA + 開發商及股東
    'https://ydwp.com.tw/', 'https://orsted.tw/zh/renewable-energy-solutions/offshore-wind/our-projects',
    'https://znwp.com.tw/', 'https://tpc-offshorewind-p2.tw/', 'https://www.venaenergy.com/',
    'https://formosa1windpower.com/', 'https://www.jera.com.tw/formosa-2/', 'https://www.corio.com/',
    'https://www.sre.com.tw/', 'https://hailongoffshorewind.com/tw/', 'https://www.cip.com.tw/',
    'https://www.yunlin-offshore.com/tw/', 'https://www.cfxd.com.tw/',
    'https://www.saswafer.com/', 'https://www.chailease.com.tw/', 'https://www.aseglobal.com/',
    'https://www.tccg.com.tw/', 'https://www.tsee.com.tw/', 'https://etp.taipower.com.tw/',
    'https://www.tsmc.com/', 'https://www.mrwatt.tw/', 'https://www.hdrenewables.com/',
    'https://www.startrade.com.tw/', 'https://www.fwenergy.com.tw/', 'https://www.jv-holding.com/',
    'https://www.fetnet.net/', 'https://www.mediatek.com/', 'https://www.umc.com/',
    'https://www.gridelf.com/taiwan', 'https://www.lantaugroup.com/',
    'https://www.csc.com.tw/', 'https://www.taiya.com.tw/', 'https://www.tccgroupholdings.com/',
    'https://www.taiwanlife.com/', 'https://www.cpc.com.tw/', 'https://www.transglobe.com.tw/',
    'https://www.acl.com.tw/', 'https://www.cathayholdings.com/', 'https://www.shinfox.com.tw/',
    'https://www.cdpq.com/', 'https://www.cop.dk/', 'https://www.edf-re.com/',
    'https://www.egco.com/', 'https://www.enervest.eu/', 'https://www.flotationenergy.com/',
    'https://www.gentari.com/', 'https://www.gpscgroup.com/', 'https://www.iberdrola.com/',
    'https://www.ixrenewables.com/', 'https://www.jera-nexbp.com/', 'https://www.mitsui.com/',
    'https://www.northlandpower.com/', 'https://www.rwe.com/en/', 'https://www.skybornrenewables.com/',
    'https://www.sojitz.com/', 'https://stonepeak.com/', 'https://totalenergies.com/',
    // 國際刊物, 研究機構, 協會 & 媒體
    'https://www.awordaboutwind.com/', 'https://foresightdk.com/', 'https://globalenergymonitor.org/',
    'https://www.oceannews.com/rss', 'https://www.offshore-energy.biz/',
    'https://www.powerengineeringint.com/', 'https://www.renewableenergyworld.com/feed/',
    'https://www.rovplanet.com/', 'https://www.subseaworldnews.com/',
    'https://www.worldpipelines.com/', 'https://www.windpower-international.com/',
    'https://www.cwea.org.cn/', 'https://jwpa.jp/en/', 'https://jwea.or.jp/',
    'https://wwindea.org/', 'https://asiawind.org/', 'https://www.globalwindsafety.org/',
    'https://www.imca-int.com/', 'https://www.kweia.or.kr/', 'https://www.wind-energie.de/',
    'https://www.wind-ship.org/', 'https://www.nwea.nl/', 'https://www.norwegianoffshorewind.no/',
    'https://svenskvindenergi.org/', 'https://www.4coffshore.com/',
    'https://www.hydro-international.com/rss', 'https://www.marinetechnologynews.com/rss',
    'https://knowledge.energyinst.org/new-energy-world', 'https://www.nawindpower.com/',
    'https://ocean-energyresources.com/feed/', 'https://www.rivieramm.com/offshore-support-journal',
    'https://www.rivieramm.com/offshore-wind-journal',
    // Social media company handles
    'https://www.linkedin.com/company/boskalis',
    'https://www.linkedin.com/company/clarksons-research',
    'https://www.linkedin.com/company/demegroup',
    'https://www.facebook.com/DEMEgroup',
    'https://www.linkedin.com/company/jan-de-nul',
    'https://www.facebook.com/jandenulgroup',
    'https://www.linkedin.com/company/van-oord',
    'https://www.facebook.com/VanOordDMC',
    'https://www.linkedin.com/company/gevernova',
    'https://www.facebook.com/gevernova',
    'https://www.linkedin.com/company/siemensgamesa/',
    'https://www.facebook.com/SiemensGamesa/',
    'https://www.linkedin.com/company/vestas',
    'https://www.facebook.com/vestas',
    'https://www.linkedin.com/company/fugro',
    'https://www.facebook.com/fugro',
    'https://www.linkedin.com/company/subsea-7/',
    'https://www.facebook.com/Subsea7Official/',
    'https://www.linkedin.com/company/technipfmc',
    'https://www.linkedin.com/company/itri',
    'https://www.linkedin.com/company/delta-electronics-emea',
    'https://www.linkedin.com/company/tsmc',
    'https://www.linkedin.com/company/mediatek',
    'https://www.facebook.com/MediaTekTaiwan',
    'https://www.linkedin.com/company/iberdrola',
    'https://www.facebook.com/iberdrola',
    'https://www.linkedin.com/company/orsted',
    'https://www.linkedin.com/company/rwe-',
  ];

  const allFeedsDecoded = ALL_FEEDS.map((u) => {
    try {
      const parsed = new URL(u);
      return parsed.searchParams.get('q') || u;
    } catch {
      return u;
    }
  }).join('\n');

  for (const rawUrl of requiredSpreadsheetUrls) {
    const norm = normalizeHostPath(rawUrl);
    const host = new URL(rawUrl).hostname.replace(/^www\./, '').toLowerCase();
    assert.ok(
      catalogNormalized.has(norm) || catalogHosts.has(host),
      `Missing spreadsheet URL in master catalog: ${rawUrl}`
    );

    if (host.includes('linkedin.com') || host.includes('facebook.com')) {
      const handleToken = norm.replace(/\/$/, '');
      assert.ok(
        allFeedsDecoded.toLowerCase().includes(handleToken),
        `Social media profile not actively queried in ALL_FEEDS: ${rawUrl}`
      );
    } else {
      const rootDomain = host.split('.').slice(-2).join('.');
      assert.ok(
        allFeedsDecoded.toLowerCase().includes(host) ||
          allFeedsDecoded.toLowerCase().includes(rootDomain),
        `Domain not actively ingested or site:-indexed in ALL_FEEDS: ${rawUrl}`
      );
    }
  }
});

function detectLang(s: string): 'en' | 'zh' | 'ja' | 'ko' {
  if (/[\uac00-\ud7af]/.test(s)) return 'ko';
  if (/[\u3040-\u30ff]/.test(s)) return 'ja';
  if (/[\u4e00-\u9fa5]/.test(s)) return 'zh';
  return 'en';
}

test('China regional tab captures Simplified/English China offshore wind & energy-system stories while staying isolated from TW/JP/KR/APAC', () => {
  const cnWindTitle = '阳江海上风电项目全容量并网发电 - 北极星风力发电网';
  assert.equal(evaluateWindGate(cnWindTitle).passed, true);
  assert.equal(detectLang(cnWindTitle), 'zh');
  const cnWindTopics = classifyArticleTopics(cnWindTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(cnWindTopics.includes('Wind Farm Update'));
  const cnWindFeats = extractArticleFeatures(cnWindTitle, '', '北极星风力发电网', cnWindTopics);
  assert.ok(cnWindFeats.some((f) => f.key === 'entity:cn_provinces'));
  assert.ok(
    scoreChinaRelevance({ title: cnWindTitle, source: '北极星风力发电网', summary: '' }) >= 5
  );

  const cnFloatingTitle = '明阳智能发布深远海漂浮式风电机组 - 财联社';
  assert.equal(evaluateWindGate(cnFloatingTitle).passed, true);
  const cnFloatingTopics = classifyArticleTopics(cnFloatingTitle, '', [], { scope: 'offshore_wind' });
  assert.ok(cnFloatingTopics.includes('Floating Wind'));
  const cnFloatingFeats = extractArticleFeatures(cnFloatingTitle, '', '财联社', cnFloatingTopics);
  assert.ok(cnFloatingFeats.some((f) => f.key === 'entity:mingyang'));
  assert.ok(scoreChinaRelevance({ title: cnFloatingTitle, source: '财联社', summary: '' }) >= 2);
  assert.equal(
    scoreTaiwanRelevance({ title: cnFloatingTitle, source: '财联社', summary: '' }),
    -99
  );
  assert.equal(
    scoreJapanRelevance({ title: cnFloatingTitle, source: '财联社', summary: '' }),
    -99
  );
  assert.equal(
    scoreKoreaRelevance({ title: cnFloatingTitle, source: '财联社', summary: '' }),
    -99
  );
  assert.equal(
    scoreApacRelevance({ title: cnFloatingTitle, source: '财联社', summary: '' }),
    -99
  );

  // Pure foreign stories fail scoreChinaRelevance
  assert.ok(
    scoreChinaRelevance({
      title: 'Taiwan Hai Long offshore wind farm reaches first power - Taipei Times',
      source: 'Taipei Times',
      summary: '',
    }) < 2
  );
  assert.ok(
    scoreChinaRelevance({
      title: 'Japan METI opens Akita offshore wind auction - Nikkei',
      source: 'Nikkei',
      summary: '',
    }) < 2
  );
  assert.ok(
    scoreChinaRelevance({
      title: 'Ørsted completes Hornsea 3 subsea cable installation in North Sea - Recharge',
      source: 'Recharge',
      summary: '',
    }) < 2
  );

  // China Energy System gate admits mainland power market / UHV / green cert items while rejecting foreign & non-wind storage
  const cnEnergyTitle = '国家能源局推动绿证交易与特高压新能源消纳 - 新华网';
  assert.equal(evaluateWindGate(cnEnergyTitle).passed, false);
  assert.equal(
    evaluateChinaEnergySystemGate({ title: cnEnergyTitle, source: '新华网', summary: '' }),
    true
  );
  assert.equal(
    determineArticleScope(cnEnergyTitle, false, false),
    'energy_system'
  );
  assert.ok(
    scoreChinaRelevance(
      { title: cnEnergyTitle, source: '新华网', summary: '' },
      { energySystemMatched: true }
    ) >= 2
  );

  assert.equal(
    evaluateChinaEnergySystemGate({
      title: 'Japan restarts nuclear power market balancing reforms - Nikkei',
      source: 'Nikkei',
      summary: '',
    }),
    false
  );
  assert.equal(evaluateWindGate('远景能源发布陆上储能新品').passed, false);
});
