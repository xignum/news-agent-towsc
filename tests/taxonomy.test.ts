import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEDICATED_WIND_FEED_URL,
  areSimilarHeadlines,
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
  haveConflictingStoryAnchors,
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
  classifyFeedFailureReason,
  clearSyncedWorkbookRecord,
  getArticlesForCategoryFromDb,
  getArticlesNeedingEnrichment,
  getHubDb,
  getSyncedWorkbookRecord,
  parseRequestedDays,
  saveSyncedWorkbookRecord,
  searchArticlesInDb,
  summarizeFailedFeeds,
  upsertIngestedArticles,
} from '../hubDb.ts';
import { buildHeuristicEntities } from '../hubEnrich.ts';
import { ALL_FEEDS, getEffectiveAllFeeds, googleNewsRss } from '../hubIngest.ts';
import { buildMasterSourcesCatalog } from '../serverSources.ts';
import { buildDefaultWorkbookData, mergeWorkbookIntoCatalog } from '../serverWorkbook.ts';
import {
  KEYWORD_SHEET_HEADERS,
  KEYWORD_TAB_TITLE,
  SOURCE_SHEET_HEADERS,
  SUMMARY_TAB_TITLE,
  WORKBOOK_CATEGORY_SPECS,
  categorizeWorkbookBySheetTitles,
  diffWorkbooks,
  parseGoogleSheetTabsToWorkbook,
  serializeKeywordsByCategoryMarkdown,
  serializeSourcesMarkdown,
  workbookToSheetPayloads,
} from '../src/shared/sheetsWorkbook.ts';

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
    'https://www.linkedin.com/company/windtaiwan/posts/?feedView=all',
    'https://tw.linkedin.com/company/eunika?utm_source=chatgpt.com',
    'https://www.linkedin.com/company/maxlines-offshore-services-inc/',
    'https://www.linkedin.com/company/towsc/',
    // Additional attachment & Request #10 Taiwan media, legal, research & aggregators
    'https://www.cna.com.tw/', 'https://www.chinatimes.com/', 'https://www.ltn.com.tw/', 'https://www.cnyes.com/',
    'https://www.nexttv.com.tw/', 'https://news.cts.com.tw/', 'https://cnews.com.tw/',
    'https://www.changhua.gov.tw/', 'https://wuo-wuo.com/', 'https://www.mnews.tw/',
    'https://finance.technews.tw/', 'https://esg.gvm.com.tw/', 'https://www.moenv.gov.tw/',
    'https://udn.com/news/cate/2/6645', 'https://ec.ltn.com.tw/', 'https://eiger.law/wind-energy/',
    'https://taiwaninsight.org/', 'https://law.asia/taiwan-renewable-energy-transition/',
    'https://bluenotes.anz.com/', 'https://iek.itri.org.tw/', 'https://www.pvinsights.com/',
    'https://www.infolink-group.com/', 'https://www.energytrend.com/', 'https://www.digitimes.com.tw/',
    'https://newtalk.tw/', 'https://tw.news.yahoo.com/', 'https://today.line.me/tw',
    'https://www.thenewslens.com/', 'https://www.managertoday.com.tw/', 'https://www.eettaiwan.com/',
    'https://www.greenpeace.org/taiwan/', 'https://www.e-info.org.tw/', 'https://www.ettoday.net/',
    // Subsea, metocean & ocean databases
    'https://www.weatherrisk.com/', 'https://geomap.gsmma.gov.tw/', 'https://odb.nstc.gov.tw/',
    'https://gweb.wra.gov.tw/', 'https://www.apemltd.com/', 'https://www.deep.nl/',
    'https://www.deltares.nl/en', 'https://www.egs-survey.com/', 'https://www.gardline.com/',
    'https://www.geoquip-marine.com/', 'https://www.mmaoffshore.com/',
    // Services, training, certification & legal/technical advisory
    'https://www.tiwtc.com/', 'https://www.nkust.edu.tw/', 'https://learnenergy.tw/',
    'https://www.gppglobal.com.tw/', 'https://www.sgs.com/zh-tw', 'https://abl-group.com/',
    'https://www.cwind.global/', 'https://www.deutsche-windtechnik.com/', 'https://www.dnv.com/',
    'https://www.fairwind.com/', 'https://www.james-fisher.com/', 'https://www.peak-wind.com/',
    'https://www.swire-renewable-energy.com/', 'https://www.tuv.com/', 'https://www.ventoenergy.com/',
    'https://www.bakermckenzie.com/', 'https://www.erm.com/', 'https://www.rpsgroup.com/',
    'https://www.tuvsud.com/', 'https://xodusgroup.com/', 'https://www.leeandli.com/',
    // Finance, banks, insurance & market data
    'https://www.ctbcbank.com/', 'https://www.bot.com.tw/', 'https://www.esunbank.com/',
    'https://www.cathaybk.com.tw/', 'https://kpmg.com/tw/zh/home.html', 'https://www.tejwin.com/',
    'https://www.tii.org.tw/', 'https://www.tdcc.com.tw/', 'https://www.cmoney.tw/',
    'https://www.aon.com/', 'https://group.bnpparibas/en/', 'https://www.ca-cib.com/',
    'https://companiesmarketcap.com/', 'https://www.lseg.com/', 'https://www.marsh.com/',
    // Turbines, blades, subsea cables & China OEMs
    'https://www.swancor.com/', 'https://www.ygg.com.tw/', 'https://www.enercon.de/en/',
    'https://www.flender.com/', 'https://www.gurit.com/', 'https://www.kkwindsolutions.com/',
    'https://www.lmwindpower.com/', 'https://www.nordex-online.com/', 'https://www.schaeffler.com/',
    'https://www.skf.com/', 'https://www.tpicomposites.com/', 'https://www.zf.com/',
    'https://www.envision-group.com/', 'https://www.goldwind.com/', 'https://www.myse.com.cn/',
    'https://www.sanyre.com/',
    'https://www.hellenic-cables.com/', 'https://www.jdrcables.com/', 'https://www.nexans.com/',
    'https://www.prysmian.com/', 'https://global-sei.com/', 'https://www.tekmargroup.com/',
    // Industry platforms
    'https://www.bcctaipei.com/', 'https://www.semi.org/en/communities/taiwan-committees/wind-energy-committee',
    'https://www.taiwanwindenergy.com/', 'https://www.business.gov.uk/campaign/uk-offshore-wind-supply-chain-directory/?lang=en-gb',
    'https://english.rvo.nl/sites/default/files/2021/10/Dutch%20Offshore%20Wind%20Guide%202022.pdf',
    'https://www.globaloffshorewind.com/', 'https://asia.guidetofloatingoffshorewind.com/supply-chain/',
    'https://iacs.org.uk/',
    // Maritime gov, WTIVs, foundations, engineering & EPCs
    'https://www.iot.gov.tw/', 'https://portal.sw.nat.gov.tw/APGQ/GB339', 'https://ocean.moi.gov.tw/',
    'https://ocean.moi.gov.tw/TENCC/', 'https://allseas.com/', 'https://www.cadeler.com/',
    'https://www.fredolsenwindcarrier.com/', 'https://www.heerema.com/', 'https://www.mcdermott.com/',
    'https://www.saipem.com/', 'https://www.swire.com/', 'https://www.jumbomaritime.nl/',
    'https://www.csmc.com.tw/', 'https://www.century.com.tw/', 'https://www.taiwansteel.com.tw/',
    'https://www.pecl.com.tw/', 'https://www.sdms.com.tw/', 'https://www.lungteh.com/',
    'https://www.iwegroup.com.tw/', 'https://www.ts-ec.com/', 'https://www.bladt.dk/',
    'https://www.eew-group.com/', 'https://sif-group.com/', 'https://www.smulders.com/',
    'https://www.welcon.dk/',
    'https://www.kunitech.com.tw/', 'https://www.rsea.com.tw/', 'https://www.sinotech.com.tw/',
    'https://www.hung-hua.com.tw/', 'https://www.htoffshore.com/',
    'https://www.arup.com/', 'https://www.cowi.com/', 'https://www.k2management.com/',
    'https://www.mottmac.com/', 'https://www.niras.com/', 'https://www.ramboll.com/',
    'https://www.tylin.com/', 'https://www.semcomaritime.com/', 'https://www.turnerandtownsend.com/',
    'https://woodthilsted.com/',
    // International & APAC/JP/KR media & regional EPCs
    'https://www.nikkan.co.jp/', 'https://koreajoongangdaily.joins.com/', 'https://www.mk.co.kr/',
    'https://www.kedglobal.com/', 'https://www.businesstimes.com.sg/', 'https://www.straitstimes.com/',
    'https://www.businessnewsaustralia.com/', 'https://vir.com.vn/', 'https://www.ptsc.com.vn/',
    'https://www.sapuraenergy.com/', 'https://www.bbc.com/news', 'https://www.cnbc.com/',
    'https://www.theguardian.com/', 'https://www.wsj.com/', 'https://worldmaritimenews.com/',
    // European O&M - Subsea inspection, IMR & cable repair
    'https://www.anatec.com/', 'https://www.cathiegroup.com/', 'https://www.deepoceangroup.com/',
    'https://www.dof.com/', 'https://www.geoxyz.eu/', 'https://www.hydrofix.co.uk/',
    'https://www.hyperbaricconsult.com/', 'https://n-sea.com/', 'https://www.sulmara.com/',
    'https://xocean.com/', 'https://acteon.com/', 'https://www.balmoralcomtec.com/',
    'https://www.uniquegroup.com/', 'https://www.briggsmarine.com/', 'https://powercsl.com/',
    'https://venterra-group.com/', 'https://reachsubsea.no/', 'https://isurvey-group.com/',
    'https://www.film-ocean.com/', 'https://aqma.no/', 'https://ducmarinegroup.com/',
    'https://www.jdcon.dk/', 'https://www.firstmarinesolutions.com/', 'https://www.oceaneering.com/',
    'https://www.irishseacontractors.com/', 'https://www.leaskmarine.com/',
    'https://pharosoffshoregroup.com/', 'https://www.rotech.co.uk/', 'https://offshoremm.com/',
    'https://www.nof.co.uk/', 'https://www.flexlife.co.uk/', 'https://belugaseatech.co.uk/',
    // European O&M - Vessel services (SOV / CSOV / CTV)
    'https://www.actamarine.com/', 'https://www.bs-offshore.com/', 'https://www.bibbymarine.com/',
    'https://esvagt.com/', 'https://www.glomar.nl/', 'https://www.iwsfleet.com/',
    'https://www.lda.fr/', 'https://www.mpi-offshore.com/', 'https://njordoffshore.com/',
    'https://www.northstarshipping.co.uk/', 'https://www.n-o-s.eu/', 'https://www.ostensjo.no/',
    'https://www.seacatservices.com/', 'https://www.seazip.com/', 'https://www.vroon.nl/',
    'https://www.windcatworkboats.com/', 'https://www.ziton.eu/',
    // European O&M - Blade maintenance, drones & robotics
    'https://www.bladefence.com/', 'https://thecyberhawk.com/', 'https://dvinblade.com/',
    'https://www.gevwindpower.com/', 'https://www.mistrasgroup.com/', 'https://www.skyspecs.com/',
    'https://www.anakata.co.uk/', 'https://www.birlinntech.com/', 'https://www.bladebug.co.uk/',
    'https://www.cornis.fr/', 'https://www.dangleacademy.com/',
    'https://www.perceptual-robotics.com/', 'https://www.skagenbladetechnology.com/',
    'https://www.skagensmaleren.dk/',
    // European O&M - Asset management & digital / SCADA
    'https://www.naturalpower.com/', 'https://onyxinsight.com/', 'https://www.outsmart.nl/',
    'https://www.searoc.com/', 'https://www.bachmann.com/', 'https://greenbyte.com/',
    'https://www.powerfactors.com/',
    // European O&M - Full-scope O&M, BoP & WTG/HV maintenance
    'https://www.altrad.com/', 'https://www.enermech.com/', 'https://www.opusintegrity.com/',
    'https://www.safinahgroup.com/', 'https://www.bilfinger.com/', 'https://cwind.group/',
    'https://forcetechnology.com/', 'https://www.3sun.co.uk/', 'https://aibel.com/',
    'https://bostonenergy.co.uk/', 'https://www.buss-energy.com/', 'https://www.connectedwind.com/',
    'https://www.fonenergyservices.com/', 'https://globalwindservice.com/', 'https://www.pdms.com/',
    'https://www.reetec.eu/', 'https://www.res-group.com/', 'https://www.scan-tech.no/',
    'https://swire-re.com/', 'https://www.windea.de/',
    'https://www.aquaterraenergy.com/', 'https://www.correllgroup.com/',
    'https://www.dynatechrenewables.com/', 'https://www.echobolt.com/', 'https://www.edshv.com/',
    'https://www.enova-service.de/', 'https://gridinta.eu/', 'https://www.ingeteam.com/',
    'https://www.jrdynamics.co.uk/', 'https://www.mjrpower.com/', 'https://www.rtswind.com/',
    'https://www.sedwell.com/', 'https://www.ventusenergy.com/', 'https://www.archerwell.com/',
    'https://www.windhoist.com/',
    // European O&M - Subsea structural monitoring & ROV / AUV specialists
    'https://4subsea.com/', 'https://hprrov.com/', 'https://rovop.com/', 'https://rovco.com/',
    'https://beam.global/', 'https://ashtead-technology.com/', 'https://www.seatronics-group.com/',
    'https://www.saab.com/products/seaeye', 'https://www.ecagroup.com/', 'https://www.kferrotech.no/',
    'https://www.ikm.com/', 'https://www.rsdiving.dk/',
    // 美洲運維廠商 (Americas O&M - SOV/CTV, Blade, OSS/HV, Operators & Subsea)
    'https://www.chouest.com/', 'https://www.atlanticwindtransfers.com/',
    'https://www.seawardservices.com/', 'https://www.ropepartner.com/',
    'https://www.spiewindconnect.com/', 'https://www.burnsmcd.com/', 'https://www.kiewit.com/',
    'https://us.orsted.com/', 'https://www.avangrid.com/', 'https://kalypsooffshore.com/',
    'https://www.canpac.ca/', 'https://www.phnx-international.com/', 'https://v2subsea.com/',
    // 亞洲維運廠商 - Korea
    'https://www.actemium.com/', 'https://www.gsentech.co.kr/', 'https://www.skoceanplant.com/',
    'https://www.dongkuksnc.co.kr/', 'https://www.hsgsungdong.com/', 'https://www.daewooenc.com/eng',
    'https://www.gsenc.com/', 'https://www.hanwhaocean.com/', 'https://en.hdec.kr/',
    'https://www.kolonglobal.com/', 'https://www.poscoenc.com/', 'https://www.samsungshi.com/eng/',
    'https://www.skecoplant.com/', 'https://www.kps.co.kr/', 'https://www.hyosungheavyindustries.com/',
    'https://www.iljinelectric.co.kr/', 'https://www.taihan.com/', 'https://www.ciner.com.tr/',
    'https://www.cip.com/', 'https://pacificoenergy.co.kr/', 'https://www.skinnovation.com/',
    'https://www.atwom.co.kr/', 'https://www.doosanenerbility.com/en', 'https://www.unison.co.kr/',
    'https://www.klem.co.kr/', 'https://owcltd.com/', 'https://www.windetect.com/',
    // 亞洲維運廠商 - Japan
    'https://okaoge.co.jp/en/', 'https://www.jwd.co.jp/', 'https://www.hokutaku-co.jp/en/',
    'https://www.horizon-om.com/', 'https://www.jfe-eng.co.jp/en/', 'https://www.marubeni.com/',
    'https://www.nyk.com/', 'https://www.eos-es.co.jp/', 'https://www.akimoku.co.jp/',
    'https://www.hosaka.co.jp/', 'https://www.eneos-re.com/', 'https://www.tohoku-epco.co.jp/',
    'https://www.mol.co.jp/en/', 'https://www.tokyokisen.co.jp/', 'https://www.fukadasalvage.co.jp/',
    'https://www.nipponsalvage.co.jp/', 'https://www.penta-ocean.co.jp/english/',
    'https://www.yorigami.co.jp/', 'https://www.nakabohtec.co.jp/',
    // 亞洲維運廠商 - China
    'https://www.dongfang.com/', 'https://www.shanghai-electric.com/', 'https://www.clypg.com.cn/',
    'https://www.ctg.com.cn/', 'https://www.cnoocengineering.com/', 'https://www.cccc3rd.com/',
    'https://www.powerchina.cn/', 'https://www.cssc.net.cn/', 'https://www.coscoshipping.com/',
    'https://www.dhhi.com.cn/', 'https://www.cimc-raffles.com/', 'https://www.zpmc.com/',
    // 亞洲維運廠商 - Australia, Singapore, Vietnam, Malaysia, Thailand, Indonesia & APAC
    'https://www.egssurvey.com.au/', 'https://www.guardiangeomatics.com.au/',
    'https://www.uteccorporation.com/', 'https://www.muehlhan.com/', 'https://www.cyanrenewables.com/',
    'https://www.pacificradiance.com/', 'https://www.posh.com.sg/',
    'https://www.synergymarinegroup.com/', 'https://www.psamarine.com/',
    'https://www.franklinoffshore.com/', 'https://www.divetechoffshore.com/',
    'https://www.mencast.com.sg/', 'https://www.kimheng.com.sg/', 'https://www.geonamics.com/',
    'http://www.str-subsea.com', 'https://www.pageo.co.id/', 'http://www.sea-landtech.com',
    'https://www.beex.sg/', 'http://www.sbss.com/', 'https://www.subdimension.global/',
    'https://www.wsoffshore.com/', 'https://www.sembcorp.com/', 'https://www.vietsov.com.vn/',
    'https://www.seahorse.com.vn/', 'https://www.t7global.com.my/', 'https://www.deleum.com/',
    'https://www.iconoffshore.com.my/', 'https://clssubsea.com/', 'https://www.mermaid-group.com/',
    'https://www.beacon-offshore.com/', 'https://www.zea-quest.com/', 'https://vantrisenergy.com/',
    'https://atlantissubsea.com/', 'https://seascapesubsea.co.id/',
    'https://www.bskh.com.my/solution/subsea-services',
    // 台灣供應鏈 additions (太陽光電, 地熱水力海洋能, 服務, 海纜, 氫能, 產業平台, 船舶, 結構, 儲能)
    'https://www.motech.com.tw/', 'https://www.neosolarpower.com/', 'https://www.gwafers.com/',
    'https://www.longi.com/', 'https://www.jinkosolar.com/', 'https://www.trinasolar.com/',
    'https://www.firstsolar.com/', 'https://www.csisolar.com/', 'https://www.solaredge.com/',
    'https://enphase.com/', 'https://www.sma.de/', 'https://www.hengs.com/',
    'https://www.urecorp.com/', 'https://www.tsecpv.com/', 'https://www.antech.com.tw/',
    'https://www.taya.com.tw/', 'https://www.solartech.com.tw/', 'https://www.kyec.com.tw/',
    'https://www.skytech.com.tw/', 'https://www.tse.com.tw/', 'https://www.everenergy.com.tw/',
    'https://www.danengroup.com/',
    'https://www.ormat.com/', 'https://fervoenergy.com/', 'https://voith.com/',
    'https://www.andritz.com/', 'https://www.ecowavepower.com/',
    'https://www.greatsea.com.tw/en/services', 'https://nauticenergy.co.uk/',
    'https://www.ateenergy.com.tw/', 'https://www.cwptw.com/',
    'https://nelhydrogen.com/', 'https://itm-power.com/', 'https://www.plugpower.com/',
    'https://www.bloomenergy.com/', 'https://www.ballard.com/', 'https://www.airliquide.com/',
    'https://www.linde.com/',
    'https://oceanpulse.com.tw/en/suppliers.html',
    'https://www.westwoodenergy.com/sectors/offshore-energy-services/marinelogix',
    'https://www.spinergie.com/market-intelligence/vessel-intelligence',
    'https://sea-impact.com/', 'https://pelergy.com/tools/wind-fleet',
    'https://www.taiwantrade.com/', 'https://www.taitra.org.tw/',
    'https://www.tasanshang.com/', 'https://www.prosperouswind.com/',
    'https://www.umo.com.tw/en/home/index.aspx', 'https://www.yihaioffshore.com/en/',
    'https://www.damen.com/', 'https://www.north-star.co.uk/', 'https://www.pkroffshore.com/',
    'https://www.vard.com/', 'https://ulstein.com/', 'https://www.strategicmarine.com/',
    'https://tc.twport.com.tw/theme/Articles?a=851',
    'https://www.simplo.com.tw/', 'https://www.fpg.com.tw/', 'https://fluenceenergy.com/',
    'https://www.wartsila.com/', 'https://www.sungrowpower.com/', 'https://www.catl.com/',
    'https://www.lgensol.com/', 'https://www.samsungsdi.com/',
    // 台灣協會/政府/智庫 additions (協會, 部會與開放資料, 智庫, 環評民間團體)
    'https://www.tpvia.org.tw/',
    'https://data.gov.tw/dataset/163720', 'https://data.gov.tw/dataset/112650',
    'https://service.moea.gov.tw/EE514/tw/geipc', 'https://www.moea.gov.tw/',
    'https://www.ndc.gov.tw/', 'https://www.oac.gov.tw/', 'https://www.moa.gov.tw/',
    'https://www.cwa.gov.tw/', 'https://www.nstc.gov.tw/', 'https://www.motc.gov.tw/',
    'https://www.wra.gov.tw/', 'https://www.moi.gov.tw/', 'https://www.banking.gov.tw/',
    'https://www.ftc.gov.tw/', 'https://www.biodiv.sinica.edu.tw/', 'https://portal.taibif.tw/',
    'https://www.taise.org.tw/', 'https://www.rcec.sinica.edu.tw/',
    'https://www.cetaceans.org.tw/', 'https://www.bird.org.tw/', 'https://www.wbst.org.tw/',
    // 台灣 PPA/CPPA additions (再生能源開發商, 售電業/綠電交易商, 綠電買家)
    'https://www.taiwan-tta.com/', 'https://www.new-greenpower.com/', 'https://www.synererenewable.com/',
    'https://www.aquila-clean-energy-apac.com/', 'https://www.baseloadcap.com/',
    'https://www.sutong.com.tw/', 'https://www.promate.com.tw/', 'https://www.yfy.com/',
    'https://www.sunnyfounder.com/', 'https://www.southpower.com.tw/',
    'https://www.hualiengreenenergy.com.tw/', 'https://www.shimenshan.com.tw/',
    'https://www.kiwienergy.com.tw/', 'https://www.sunnyrich.com.tw/',
    'https://www.sdmonster.com.tw/', 'https://www.tienengreen.com.tw/',
    'https://www.hotaimotor.com.tw/', 'https://www.jardines.com/',
    'https://www.twcarbon.com.tw/', 'https://www.gorilla-energy.com.tw/',
    'https://www.taiwancarbon.com/', 'https://sas-ses.energy/',
    'https://www.taiwanmobile.com/', 'https://www.winbond.com/', 'https://www.nanya.com/',
    'https://www.airproducts.com/', 'https://www.americanexpress.com/',
    'https://www.ecic.com/', 'https://www.largan.com.tw/', 'https://blog.google/',
    // 台灣風場/開發商/股東 additions
    'https://venagroup.com/', 'https://www.bluefloat.com/', 'https://www.macquarie.com/', 'https://www.wpd.de/',
    // 台灣電網/輸電 additions (國際電網機構)
    'https://www.neso.energy/', 'https://www.entsoe.eu/', 'https://www.cigre.org/',
    'https://www.iea.org/energy-system/electricity/grids-and-infrastructure',
    // 台灣儲能/調度 additions (市場平台, 政府, 廠商, 國際儲能協會/研究)
    'https://ic.tpex.org.tw/introduce.php?ic=E000', 'https://www.ida.gov.tw/',
    'https://www.syen.com.tw/', 'https://www.rechargepower.com.tw/', 'https://www.lithium-energy.com/',
    'https://www.liteon.com/', 'https://www.fsp-group.com/', 'https://www.yulonenergy.com.tw/',
    'https://www.aleees.com/', 'https://www.ritwin.com.tw/', 'https://www.benqmaterials.com/',
    'https://www.longenergy.com.tw/', 'https://www.ginlong.com.tw/', 'https://www.chromaate.com/',
    'https://www.gustech.com.tw/', 'https://www.enetek.com.tw/', 'https://www.concords.com.tw/',
    'https://www.acbel.com/', 'https://atenergy.com.tw/', 'https://www.rongcarbon.com/',
    'https://www.seetel-energy.com/', 'https://grtek.com.tw/',
    'https://www.hydropower.org/', 'https://ease-storage.eu/',
    'https://www.ldescouncil.com/', 'https://www.benchmarkminerals.com/',
    // 台灣專案融資/投資 additions (台資聯貸銀行, 法律事務所, 國際ECA, 交易平台, 顧問, 基金, 外資銀行)
    'https://www.megabank.com.tw/', 'https://www.firstbank.com.tw/', 'https://www.hncb.com.tw/',
    'https://www.tcb-bank.com.tw/', 'https://www.bankchb.com/', 'https://www.landbank.com.tw/',
    'https://www.tbb.com.tw/', 'https://www.scsb.com.tw/', 'https://www.taishinbank.com.tw/',
    'https://www.kgibank.com/', 'https://www.ktb.com.tw/', 'https://www.tcbbank.com.tw/',
    'https://www.entiebank.com.tw/', 'https://www.bop.com.tw/', 'https://www.skbank.com.tw/',
    'https://www.agribank.com.tw/', 'https://www.eximbank.com.tw/', 'https://www.lcs.com.tw/',
    'https://www.ksure.or.kr/', 'https://www.credendo.com/', 'https://www.eifo.dk/',
    'https://www.ukexportfinance.gov.uk/', 'https://www.nexi.go.jp/', 'https://www.jbic.go.jp/',
    'https://www.eulerhermes.com/', 'https://www.bpifrance.com/', 'https://www.inframationnews.com/',
    'https://www.proximoinfra.com/', 'https://www.pfie.com/', 'https://www.gtreview.com/',
    'https://afry.com/', 'https://www.pwc.com/', 'https://www.deloitte.com/',
    'https://www.blackstone.com/', 'https://www.aresmgmt.com/', 'https://www.brookfield.com/',
    'https://www.apollo.com/', 'https://www.orrick.com/', 'https://www.wfw.com/',
    'https://www.cliffordchance.com/', 'https://www.linklaters.com/', 'https://www.gcube-insurance.com/',
    'https://www.mufg.jp/', 'https://www.partnersgroup.com/', 'https://www.blackrock.com/',
    'https://www.ifminvestors.com/', 'https://www.allianzgi.com/', 'https://renewablesnow.com/',
    'https://ijglobal.com/', 'https://www.climatebonds.net/', 'https://www.smbc.co.jp/',
    'https://www.mizuhogroup.com/', 'https://www.db.com/', 'https://www.societegenerale.com/',
    'https://www.abnamro.com/', 'https://natixis.com/', 'https://www.bbva.com/',
    'https://www.hkbea.com/', 'https://www.ocbc.com/', 'https://www.commerzbank.com/',
    'https://www.kdb.co.kr/', 'https://www.sbishinseibank.co.jp/', 'https://www.jpmorgan.com/',
    'https://www.santander.com/', 'https://www.kfw-ipex-bank.de/',
    // International Media (22)
    'https://www.hellenicshippingnews.com/', 'https://www.upstreamonline.com/', 'https://map.tgs4c.com/offshorewind/',
    'https://www.windsystemsmag.com/', 'https://www.bnamericas.com/', 'https://www.windkraft-journal.de/',
    'https://montel.energy/', 'https://www.hydrogeninsight.com/', 'https://energycentral.com/',
    'https://www.power-eng.com/', 'https://www.pv-magazine.com/', 'https://www.pv-tech.org/',
    'https://taiyangnews.info/', 'https://www.solarpowerportal.co.uk/', 'https://www.solarpowerworldonline.com/',
    'https://www.businessgreen.com/', 'https://www.energylivenews.com/', 'https://www.renewableenergymagazine.com/',
    'https://www.theenergymix.com/', 'https://grist.org/', 'https://www.climatechangenews.com/',
    'https://www.edie.net/',
    // International Associations, Think Tanks, Regulators & Marine Ecology (80)
    'https://ember-energy.org/', 'https://auroraer.com/', 'https://carbontracker.org/',
    'https://www.globaldata.com/', 'https://www.ise.fraunhofer.de/', 'https://www.ren21.net/',
    'https://www.irena.org/', 'https://globalrenewablesalliance.org/', 'https://www.geothermal-energy.org/',
    'https://wfo-global.org/', 'https://gh2.org/', 'https://oceanenergypathway.org/',
    'https://globaloffshorewindalliance.org/', 'https://gowa-energy.org/', 'https://www.ocean-energy-systems.org/',
    'https://www.gplusoffshorewind.com/', 'https://tethys.pnnl.gov/', 'https://www.ices.dk/',
    'https://uk.whales.org/', 'https://www.birdlife.org/', 'https://www.iucn.org/',
    'https://smartenergy.org.au/', 'https://seanz.org.nz/', 'https://cleanenergycouncil.org.au/',
    'https://www.offshorewindus.org/', 'https://renewablesassociation.ca/', 'https://cleanpower.org/',
    'https://acore.org/', 'https://nationaloffshorewind.org/', 'https://rwsc.org/',
    'https://www.boem.gov/', 'https://seia.org/', 'https://amdee.org/',
    'https://www.solarpowereurope.org/', 'https://www.globalsolarcouncil.org/', 'https://www.kowpa.or.kr/',
    'https://www.jpea.gr.jp/', 'https://www.inwea.org/', 'https://www.indianwindpower.com/',
    'https://www.creia.net/', 'https://abeeolica.org.br/', 'https://acera.cl/',
    'https://www.owic.org.uk/', 'https://www.orjip.org.uk/', 'https://www.supergen-ore.net/',
    'https://oeuk.org.uk/', 'https://www.thecrownestate.co.uk/', 'https://www.intermanager.org/',
    'https://www.imarest.org/', 'https://www.ics-shipping.org/', 'https://www.iaphworldports.org/',
    'https://www.iala-aism.org/', 'https://www.cirm.org/', 'https://www.bimco.org/',
    'https://www.ampp.org/', 'https://iadc.org/', 'https://www.psew.pl/',
    'https://www.norwep.com/', 'https://www.nedzero.nl/', 'https://www.france-renouvelables.fr/',
    'https://www.fornybarnorge.no/', 'https://www.associazioneaero.it/', 'https://windenergyireland.com/',
    'https://pimew.pl/', 'https://greenpowerdenmark.dk/', 'https://bwo-offshorewind.de/',
    'https://www.oceanenergy-europe.eu/', 'https://offshore-coalition.eu/', 'https://www.offshore-stiftung.de/en',
    'https://www.vdma.org/', 'https://www.wab.net/', 'https://www.anev.org/',
    'https://www.elettricitafutura.it/', 'https://www.suisse-eole.ch/', 'https://www.igwindkraft.at/',
    'https://eletaen.gr/', 'https://www.eurelectric.org/', 'https://hydrogeneurope.eu/',
    'https://energy.ec.europa.eu/', 'https://www.wavec.org/en',
    // Taiwan & Global O&M / Asset Management Additions (4 new + 2 previously tracked)
    'https://www.mtic.org.tw/', 'https://www.woodmac.com/',
    'https://www.roperobotics.com/', 'https://www.aerones.com/',
    'https://www.bladebug.com/', 'https://ore.catapult.org.uk/',
    // Taiwan & Global Critical Raw Materials, Manufacturing & Trade Authorities (12 new + IEA Critical Minerals)
    'https://www.moeaidb.gov.tw/', 'https://www.trade.gov.tw/',
    'https://www.moeaitc.gov.tw/', 'https://web.customs.gov.tw/',
    'https://www.iea.org/topics/critical-minerals',
    'https://www.usgs.gov/centers/national-minerals-information-center',
    'https://www.fastmarkets.com/', 'https://www.metal.com/',
    'https://lynasrareearths.com/', 'https://mpmaterials.com/',
    'https://www.bis.gov/', 'https://ustr.gov/', 'https://www.wto.org/',
    // Procurement portal verification
    'https://www.orstedprocurement.com/web/login.html',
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
      const handleToken = norm
        .split('?')[0]
        .replace(/\/posts\/?$/, '')
        .replace(/\/$/, '')
        .replace(/^tw\.linkedin\.com/, 'linkedin.com');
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

test('unified 00-21 Google Sheets workbook matches GitHub SOURCES.md and KEYWORDS_BY_CATEGORY.md 1:1', () => {
  const wb = buildDefaultWorkbookData();
  assert.equal(wb.categories.length, 20);
  assert.equal(
    wb.categories.reduce((acc, c) => acc + c.rows.length, 0),
    1777
  );
  assert.equal(
    wb.categories.filter((c) => c.catNum <= 17).reduce((acc, c) => acc + c.rows.length, 0),
    1484
  );
  assert.equal(
    wb.categories.filter((c) => c.catNum >= 18).reduce((acc, c) => acc + c.rows.length, 0),
    293
  );
  assert.ok(wb.keywords.length >= 250);

  // Verify Google Sheets tab title rules (<= 100 chars, unique, zero forbidden characters)
  const forbiddenChars = /[*?:\\/[\]]/;
  const allTitles = [
    SUMMARY_TAB_TITLE,
    ...WORKBOOK_CATEGORY_SPECS.map((s) => s.tabTitle),
    KEYWORD_TAB_TITLE,
  ];
  assert.equal(new Set(allTitles).size, allTitles.length);
  for (const title of allTitles) {
    assert.ok(title.length > 0 && title.length <= 100, `Invalid sheet title length: ${title}`);
    assert.equal(forbiddenChars.test(title), false, `Forbidden sheet title chars: ${title}`);
  }

  // Verify GitHub Markdown files match serialized Sheets Sync workbook byte-for-byte
  const rootDir = path.resolve(import.meta.dirname, '..');
  const diskSourcesMd = fs.readFileSync(path.join(rootDir, 'SOURCES.md'), 'utf8');
  const diskKeywordsMd = fs.readFileSync(path.join(rootDir, 'KEYWORDS_BY_CATEGORY.md'), 'utf8');

  assert.equal(diskSourcesMd, serializeSourcesMarkdown(wb, null));
  assert.equal(diskKeywordsMd, serializeKeywordsByCategoryMarkdown(wb, null));
  assert.ok(diskSourcesMd.includes(`## ${SUMMARY_TAB_TITLE}`));
  assert.ok(diskSourcesMd.includes(`## ${KEYWORD_TAB_TITLE}`));
  assert.ok(diskKeywordsMd.includes(`## ${KEYWORD_TAB_TITLE}`));
  assert.ok(diskKeywordsMd.includes(`| ${KEYWORD_SHEET_HEADERS.join(' | ')} |`));
});

test('two-way manual Google Sheet edits diff cleanly, persist in SQLite, update active feeds, and regenerate matching Markdown', () => {
  const baseline = buildDefaultWorkbookData();
  const payloads = workbookToSheetPayloads(baseline);

  // Build simulated Google Sheets tab matrices and perform manual edits on Tab 04 and Tab 21
  const sheetMap: Record<string, string[][]> = {};
  for (const p of payloads) {
    sheetMap[p.tabTitle] = p.values.map((row) => [...row]);
  }

  const twMediaTitle = WORKBOOK_CATEGORY_SPECS[3].tabTitle;
  const twMediaMatrix = sheetMap[twMediaTitle];
  assert.deepEqual(twMediaMatrix[0], [...SOURCE_SHEET_HEADERS]);
  // Delete row 2, edit row 1 note, append a brand new active feed row
  const deletedSourceName = twMediaMatrix[2][3];
  twMediaMatrix.splice(2, 1);
  twMediaMatrix[1][6] = 'Manually updated Taiwan outlet note';
  twMediaMatrix.push([
    '999',
    '999',
    '台灣媒體-新增手動追蹤',
    'Custom Manual Wind Feed',
    'https://example-offshore-news.org/rss.xml',
    'Active Feed ✅',
    'Added manually in Google Sheets',
  ]);

  const kwMatrix = sheetMap[KEYWORD_TAB_TITLE];
  assert.deepEqual(kwMatrix[0], [...KEYWORD_SHEET_HEADERS]);
  // Edit an existing rule in Tab 21 + add a brand new Google News Search Query row
  kwMatrix[7][6] = `${kwMatrix[7][6]}, custom-policy-token`;
  const customQuery = '("Round 3-3" OR "海廣風場") Taiwan "offshore wind"';
  kwMatrix.push([
    '999',
    '999',
    'Search Queries · Google 新聞搜尋查詢 (Taiwan)',
    'Taiwan Custom Sheet Query #99 (zh-TW)',
    'Google News RSS · Taiwan',
    'Active ✅',
    customQuery,
  ]);

  const parsed = parseGoogleSheetTabsToWorkbook(sheetMap, baseline);
  assert.equal(parsed.matchedTabs.length, 21);

  const diff = diffWorkbooks(baseline, parsed.workbook);
  assert.equal(diff.totalAdded, 2); // 1 source in Tab 04 + 1 keyword rule in Tab 21
  assert.equal(diff.totalRemoved, 1); // deleted row 2 in Tab 04
  assert.equal(diff.totalModified, 2); // edited Tab 04 row 1 note + edited Tab 21 rule row
  assert.ok(diff.changedTabs.some((t) => t.catNum === 4));
  assert.ok(diff.changedTabs.some((t) => t.catNum === 21));

  // Persist to SQLite and verify catalog, effective feeds, and regenerated Markdown reflect the manual edits
  if (!process.env.HUB_DB_PATH) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'towsc-wb-sync-'));
    process.env.HUB_DB_PATH = path.join(tmpDir, 'hub.sqlite');
  }
  getHubDb();
  clearSyncedWorkbookRecord();
  try {
    saveSyncedWorkbookRecord({
      spreadsheetId: 'sheet_test_123',
      spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/sheet_test_123/edit',
      workbook: parsed.workbook,
      syncedByEmail: 'analyst@towsc.com',
    });

    const loaded = getSyncedWorkbookRecord();
    assert.ok(loaded);
    assert.equal(loaded.meta.isCustomSynced, true);
    assert.equal(loaded.meta.spreadsheetId, 'sheet_test_123');

    const baseCatalog = buildMasterSourcesCatalog(googleNewsRss);
    const mergedCatalog = mergeWorkbookIntoCatalog(baseCatalog, loaded.workbook, true);
    assert.ok(mergedCatalog.some((r) => r.links === 'https://example-offshore-news.org/rss.xml'));
    assert.equal(
      mergedCatalog.some((r) => r.website === deletedSourceName),
      false
    );

    const effectiveFeeds = getEffectiveAllFeeds();
    assert.ok(effectiveFeeds.includes('https://example-offshore-news.org/rss.xml'));
    assert.ok(effectiveFeeds.includes(googleNewsRss(customQuery, 'zh-TW')));

    const regeneratedSources = serializeSourcesMarkdown(loaded.workbook, loaded.meta.syncedAt);
    const regeneratedKeywords = serializeKeywordsByCategoryMarkdown(
      loaded.workbook,
      loaded.meta.syncedAt
    );
    assert.ok(regeneratedSources.includes('Custom Manual Wind Feed'));
    assert.ok(regeneratedSources.includes('custom-policy-token'));
    assert.ok(regeneratedKeywords.includes('custom-policy-token'));
    assert.ok(regeneratedKeywords.includes('Taiwan Custom Sheet Query #99'));
  } finally {
    clearSyncedWorkbookRecord();
  }
});

test('custom and renamed Google Sheet tab titles are preserved and categorize current sources & keywords accurately by sheet title', () => {
  const baseline = buildDefaultWorkbookData();

  // Simulate a user who edited Google Sheets: renamed tabs without 01-20 prefixes, created new custom category tabs, and left Summary/Master sources/Results tabs present
  const customSheetTabs: Record<string, string[][]> = {
    '00. Summary · 分類總覽': [['#', 'Tab Name · 分頁名稱', 'Live Rows · 即時筆數']],
    'Master sources': [
      [...SOURCE_SHEET_HEADERS],
      ['1', '1', 'Master', 'Combined Source Link', 'https://example-master-only.org/', 'Indexed Portal 🔍', 'Should not become a category'],
    ],
    Sheet1: [],
    'EU Offshore O&M · 歐洲運維': [
      [...SOURCE_SHEET_HEADERS],
      ['1', '1', 'Subsea', 'Cathie', 'https://www.cathiegroup.com/', 'Indexed Portal 🔍', 'User custom note preserved'],
    ],
    'Taiwan Media & Press · 台灣新聞媒體': [[...SOURCE_SHEET_HEADERS]],
    'Taiwan Supply Chain · 台灣供應鏈與製造': [[...SOURCE_SHEET_HEADERS]],
    'Taiwan Project Finance & Banks · 台灣融資銀行': [[...SOURCE_SHEET_HEADERS]],
    'Floating Wind · 浮動式風電': [[...SOURCE_SHEET_HEADERS]],
    'Environment & Fisheries · 環境漁業': [[...SOURCE_SHEET_HEADERS]],
    'Social Media · 社群專頁': [[...SOURCE_SHEET_HEADERS]],
    'Active RSS & Google News · 即時新聞查詢': [[...SOURCE_SHEET_HEADERS]],
    'Results (TAIWAN)': [
      ['Title', 'Source', 'Published', 'Language', 'Topics', 'Summary', 'Link'],
      ['Taiwan Wind News', 'UDN', '2026-01-01', 'zh-TW', 'Policy', 'Summary', 'https://example-result.tw/news/1'],
    ],
    '22. Results (TAIWAN)': [['Title', 'Source', 'Published', 'Language', 'Topics', 'Summary', 'Link']],
  };

  // 1) Dynamic parsing preserves custom unnumbered tabs and exact titles (ignoring Summary, Master sources, blank Sheet1, and Results (TAIWAN))
  const parsed = parseGoogleSheetTabsToWorkbook(customSheetTabs, baseline);
  assert.equal(parsed.workbook.categories.length, 8);
  assert.equal(parsed.workbook.categories.some((c) => /master sources/i.test(c.tabTitle)), false);
  assert.equal(parsed.workbook.categories.some((c) => /results/i.test(c.tabTitle)), false);
  assert.equal(parsed.workbook.categories[0].tabTitle, 'EU Offshore O&M · 歐洲運維');
  assert.equal(parsed.workbook.categories[0].enTitle, 'EU Offshore O&M');
  assert.equal(parsed.workbook.categories[0].zhTitle, '歐洲運維');
  assert.equal(parsed.workbook.categories[4].tabTitle, 'Floating Wind · 浮動式風電');

  // Even without a Keyword tab in the edited sheet, parsed keyword category keys auto-align to the sheet's individual segments
  const customSheetTitlesSet = new Set(parsed.workbook.categories.map((c) => c.tabTitle));
  assert.ok(parsed.workbook.keywords.every((k) => customSheetTitlesSet.has(k.subcategory)));

  // 2) Categorize current list in fill_unassigned mode (keeps manual row notes + assigns rest + groups keywords)
  const categorized = categorizeWorkbookBySheetTitles(customSheetTabs, baseline, {
    mode: 'fill_unassigned',
    categorizeKeywords: true,
  });

  assert.equal(categorized.workbook.categories.length, 8);
  assert.equal(categorized.keptExistingCount, 1);
  assert.ok(categorized.assignedCount > 1000);
  assert.equal(categorized.keywordsCategorizedCount, categorized.workbook.keywords.length);

  const byTitle = new Map(categorized.workbook.categories.map((c) => [c.tabTitle, c.rows]));

  // Manual row note on Cathie is untouched
  const euOmRows = byTitle.get('EU Offshore O&M · 歐洲運維') || [];
  const cathie = euOmRows.find((r) => r.link.includes('cathiegroup.com'));
  assert.ok(cathie);
  assert.equal(cathie.notes, 'User custom note preserved');

  // Taiwan media -> Taiwan Media & Press
  const twMediaRows = byTitle.get('Taiwan Media & Press · 台灣新聞媒體') || [];
  assert.ok(twMediaRows.some((r) => r.link.includes('money.udn.com')));

  // Supply chain manufacturer -> Taiwan Supply Chain
  const supplyRows = byTitle.get('Taiwan Supply Chain · 台灣供應鏈與製造') || [];
  assert.ok(supplyRows.some((r) => r.link.includes('centurywind.com.tw')));

  // Bank -> Taiwan Project Finance & Banks
  const financeRows = byTitle.get('Taiwan Project Finance & Banks · 台灣融資銀行') || [];
  assert.ok(financeRows.some((r) => r.link.includes('bot.com.tw') || r.link.includes('ctbcbank.com')));

  // Floating wind companies -> Floating Wind custom tab
  const floatingRows = byTitle.get('Floating Wind · 浮動式風電') || [];
  assert.ok(floatingRows.some((r) => r.link.includes('bluefloat.com')));

  // Environment NGOs -> Environment & Fisheries
  const envRows = byTitle.get('Environment & Fisheries · 環境漁業') || [];
  assert.ok(envRows.some((r) => r.link.includes('cetaceans.org.tw')));

  // LinkedIn / Facebook handles -> Social Media
  const socialRows = byTitle.get('Social Media · 社群專頁') || [];
  assert.ok(socialRows.some((r) => r.link.includes('linkedin.com')));

  // Google News feeds -> Active RSS & Google News
  const rssRows = byTitle.get('Active RSS & Google News · 即時新聞查詢') || [];
  assert.ok(rssRows.some((r) => r.link.includes('news.google.com/rss/search')));

  // Keywords tab rows are grouped strictly by the sheet's individual segments (excluding Master sources & Results (TAIWAN))
  assert.ok(categorized.workbook.keywords.every((k) => customSheetTitlesSet.has(k.subcategory)));

  // Markdown serialization handles custom 8-tab layout dynamically and excludes Master sources & Results (TAIWAN)
  const md = serializeSourcesMarkdown(categorized.workbook, null);
  const kwMd = serializeKeywordsByCategoryMarkdown(categorized.workbook, null);
  assert.ok(md.includes('**8 Source Category Tabs (`01`–`08`)**'));
  assert.ok(md.includes('## Floating Wind · 浮動式風電'));
  assert.equal(md.includes('## Master sources'), false);
  assert.equal(md.includes('## Results (TAIWAN)'), false);
  assert.equal(kwMd.includes('Master sources'), false);
  assert.equal(kwMd.includes('Results (TAIWAN)'), false);

  // recategorize_all mode assigns every unique URL from scratch without duplicates across tabs
  const recatAll = categorizeWorkbookBySheetTitles(customSheetTabs, baseline, {
    mode: 'recategorize_all',
    categorizeKeywords: false,
  });
  const totalRecatRows = recatAll.workbook.categories.reduce((acc, c) => acc + c.rows.length, 0);
  assert.ok(totalRecatRows >= 1290);
});

test('/api/articles days parser and SQLite category query default to 1 day (24h) and respect 1, 3, 7, and 14 day windows', () => {
  assert.equal(parseRequestedDays(undefined), 1);
  assert.equal(parseRequestedDays(''), 1);
  assert.equal(parseRequestedDays('1'), 1);
  assert.equal(parseRequestedDays('24h'), 1);
  assert.equal(parseRequestedDays('3'), 3);
  assert.equal(parseRequestedDays('3d'), 3);
  assert.equal(parseRequestedDays('7'), 7);
  assert.equal(parseRequestedDays('7d'), 7);
  assert.equal(parseRequestedDays('14'), 14);
  assert.equal(parseRequestedDays('8-14d'), 14);

  if (!process.env.HUB_DB_PATH) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'towsc-days-'));
    process.env.HUB_DB_PATH = path.join(tmpDir, 'hub.sqlite');
  }
  const db = getHubDb();
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  upsertIngestedArticles([
    {
      id: `art_tw_day_test_6h_${now}`,
      canonicalUrl: `https://example.com/tw-day-test-6h-${now}`,
      originalUrl: `https://example.com/tw-day-test-6h-${now}`,
      title: 'Taiwan Offshore Wind Update Today (6h)',
      source: 'OffshoreWIND.biz',
      summary: 'Recent 24h update',
      pubDate: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
      pubMs: now - 6 * 60 * 60 * 1000,
      fetchedAt: new Date(now).toISOString(),
      language: 'en',
      scope: 'offshore_wind',
      topics: ['Wind Farm Update'],
      features: [],
      sourcePriority: 3,
      regions: ['taiwan'],
      feedUrl: 'https://www.offshorewind.biz/feed/',
      rawPayload: {},
    },
    {
      id: `art_tw_day_test_2d_${now}`,
      canonicalUrl: `https://example.com/tw-day-test-2d-${now}`,
      originalUrl: `https://example.com/tw-day-test-2d-${now}`,
      title: 'Taiwan Offshore Wind Update (2d ago)',
      source: 'OffshoreWIND.biz',
      summary: 'Within 3 days',
      pubDate: new Date(now - 2 * dayMs).toISOString(),
      pubMs: now - 2 * dayMs,
      fetchedAt: new Date(now).toISOString(),
      language: 'en',
      scope: 'offshore_wind',
      topics: ['Wind Farm Update'],
      features: [],
      sourcePriority: 3,
      regions: ['taiwan'],
      feedUrl: 'https://www.offshorewind.biz/feed/',
      rawPayload: {},
    },
    {
      id: `art_tw_day_test_5d_${now}`,
      canonicalUrl: `https://example.com/tw-day-test-5d-${now}`,
      originalUrl: `https://example.com/tw-day-test-5d-${now}`,
      title: 'Taiwan Offshore Wind Update (5d ago)',
      source: 'OffshoreWIND.biz',
      summary: 'Within 7 days',
      pubDate: new Date(now - 5 * dayMs).toISOString(),
      pubMs: now - 5 * dayMs,
      fetchedAt: new Date(now).toISOString(),
      language: 'en',
      scope: 'offshore_wind',
      topics: ['Wind Farm Update'],
      features: [],
      sourcePriority: 3,
      regions: ['taiwan'],
      feedUrl: 'https://www.offshorewind.biz/feed/',
      rawPayload: {},
    },
    {
      id: `art_tw_day_test_10d_${now}`,
      canonicalUrl: `https://example.com/tw-day-test-10d-${now}`,
      originalUrl: `https://example.com/tw-day-test-10d-${now}`,
      title: 'Taiwan Offshore Wind Update (10d ago)',
      source: 'OffshoreWIND.biz',
      summary: 'Within 14 days',
      pubDate: new Date(now - 10 * dayMs).toISOString(),
      pubMs: now - 10 * dayMs,
      fetchedAt: new Date(now).toISOString(),
      language: 'en',
      scope: 'offshore_wind',
      topics: ['Wind Farm Update'],
      features: [],
      sourcePriority: 3,
      regions: ['taiwan'],
      feedUrl: 'https://www.offshorewind.biz/feed/',
      rawPayload: {},
    },
  ]);

  const titlesFor = (days?: number) =>
    new Set(
      (days === undefined
        ? getArticlesForCategoryFromDb('taiwan')
        : getArticlesForCategoryFromDb('taiwan', days)
      ).map((a) => a.title)
    );

  const default1d = titlesFor();
  assert.equal(default1d.has('Taiwan Offshore Wind Update Today (6h)'), true);
  assert.equal(default1d.has('Taiwan Offshore Wind Update (2d ago)'), false);
  assert.equal(default1d.has('Taiwan Offshore Wind Update (5d ago)'), false);
  assert.equal(default1d.has('Taiwan Offshore Wind Update (10d ago)'), false);

  const d3 = titlesFor(3);
  assert.equal(d3.has('Taiwan Offshore Wind Update Today (6h)'), true);
  assert.equal(d3.has('Taiwan Offshore Wind Update (2d ago)'), true);
  assert.equal(d3.has('Taiwan Offshore Wind Update (5d ago)'), false);

  const d7 = titlesFor(7);
  assert.equal(d7.has('Taiwan Offshore Wind Update (5d ago)'), true);
  assert.equal(d7.has('Taiwan Offshore Wind Update (10d ago)'), false);

  const d14 = titlesFor(14);
  assert.equal(d14.has('Taiwan Offshore Wind Update (10d ago)'), true);

  // Clean up inserted synthetic test rows so any shared DB stays tidy
  db.prepare(`DELETE FROM articles WHERE canonical_url LIKE ?`).run(`https://example.com/tw-day-test-%-${now}`);
});

test('summarizeFailedFeeds groups unavailable sources by failure reason with accurate counts', () => {
  assert.equal(classifyFeedFailureReason(403, 'HTTP 403'), 'anti-bot scripts / access blocked (403)');
  assert.equal(classifyFeedFailureReason(429, 'HTTP 429'), 'rate limiting (429)');
  assert.equal(classifyFeedFailureReason(404, 'HTTP 404'), 'missing or removed pages (404/410)');
  assert.equal(
    classifyFeedFailureReason(0, 'Timeout during DNS lookup (slow.example, 5001ms)'),
    'DNS lookup timeouts'
  );
  assert.equal(
    classifyFeedFailureReason(0, 'Timeout during TCP/TLS connect (slow.example, 10001ms)'),
    'connection / TLS stalls (firewall drop or unreachable host)'
  );
  assert.equal(
    classifyFeedFailureReason(0, 'Timeout after 2 redirect(s) waiting for slow.example (10002ms)'),
    'redirect chain timeouts (multi-hop stalls)'
  );
  assert.equal(
    classifyFeedFailureReason(0, 'Timeout while downloading response body from slow.example (1024 bytes, 10001ms)'),
    'slow feed download stalls (body timeout)'
  );
  assert.equal(
    classifyFeedFailureReason(0, 'Timeout waiting for server response / TTFB from slow.example (10001ms)'),
    'slow server response / silent WAF stalls (TTFB timeout)'
  );
  assert.equal(
    classifyFeedFailureReason(0, 'The operation was aborted due to timeout'),
    'other request timeouts (30s limit)'
  );
  assert.equal(classifyFeedFailureReason(502, 'HTTP 502'), 'upstream server errors (5xx)');
  assert.equal(classifyFeedFailureReason(0, 'getaddrinfo ENOTFOUND example.invalid'), 'network / DNS / SSL errors');
  assert.equal(classifyFeedFailureReason(200, 'Non-whitespace before first tag'), 'invalid RSS / XML format');

  const breakdown = summarizeFailedFeeds([
    {
      feedUrl: 'https://www.healthy.com/feed/',
      feedName: 'Healthy Feed',
      etag: null,
      lastModified: null,
      lastAttemptAt: '2026-12-09T00:00:00Z',
      lastSuccessAt: '2026-12-09T00:00:00Z',
      lastStatus: 200,
      lastItemCount: 10,
      consecutiveFailures: 0,
      lastError: null,
    },
    {
      feedUrl: 'https://www.rechargenews.com/api/feed/rss',
      feedName: 'Recharge',
      etag: null,
      lastModified: null,
      lastAttemptAt: '2026-12-09T00:00:00Z',
      lastSuccessAt: null,
      lastStatus: 403,
      lastItemCount: 0,
      consecutiveFailures: 4,
      lastError: 'HTTP 403',
    },
    {
      feedUrl: 'https://www.windpowermonthly.com/rss/news',
      feedName: null,
      etag: null,
      lastModified: null,
      lastAttemptAt: '2026-12-09T00:00:00Z',
      lastSuccessAt: null,
      lastStatus: 403,
      lastItemCount: 0,
      consecutiveFailures: 2,
      lastError: 'HTTP 403',
    },
    {
      feedUrl: 'https://slow.port.tw/rss.xml',
      feedName: 'Slow Port',
      etag: null,
      lastModified: null,
      lastAttemptAt: '2026-12-09T00:00:00Z',
      lastSuccessAt: null,
      lastStatus: 0,
      lastItemCount: 0,
      consecutiveFailures: 3,
      lastError: 'Timeout waiting for server response / TTFB from slow.port.tw (10002ms)',
    },
  ]);

  assert.deepEqual(breakdown, [
    { reason: 'anti-bot scripts / access blocked (403)', count: 2 },
    { reason: 'slow server response / silent WAF stalls (TTFB timeout)', count: 1 },
  ]);
});

test('tighter headline deduplication merges slightly reworded and cross-lingual duplicates while rejecting conflicting stories', () => {
  // 1. Ørsted vs Orsted, 840MW vs 840 MW, Dadu 1 vs Taiwan auction rewordings & Chinese equivalents
  const orstedA = 'Ørsted Secures 840MW for New Offshore Wind Farm Off Taiwan - OE Digital';
  const orstedB = 'Orsted wins 840 MW capacity in Taiwan offshore wind auction - marketscreener.com';
  const orstedC = 'Ørsted awarded 840 MW for Dadu 1 offshore wind project in Taiwan - Windtech International';
  const orstedZh1 = '離岸風電3-3期選商出爐 沃旭獲配840MW開發容量 - DIGITIMES';
  const orstedZh2 = '離岸風電3-3選商揭曉 沃旭勝出 - 經濟日報';
  assert.equal(areSimilarHeadlines(orstedA, orstedB), true);
  assert.equal(areSimilarHeadlines(orstedA, orstedC), true);
  assert.equal(areSimilarHeadlines(orstedA, orstedZh1), true);
  assert.equal(areSimilarHeadlines(orstedZh1, orstedZh2), true);

  // 2. US multistate $1.1B lawsuit rewordings ($1.1B vs $1.1bn vs $1.1 billion, NY vs NJ vs Eight states)
  const usSuitA = 'Eight US States Sue Trump Over $1.1bn Offshore Wind Project Deal - The Whistler Newspaper';
  const usSuitB = 'New York, 7 other states sue Trump administration over $1.1B payout to scrap offshore wind projects';
  const usSuitC = 'NJ, seven other states sue Trump administration over $1.1 billion offshore wind deal';
  const usSuitD = 'Eight states sue to void $1.1 billion payout to RWE for New York wind lease';
  assert.equal(areSimilarHeadlines(usSuitA, usSuitB), true);
  assert.equal(areSimilarHeadlines(usSuitA, usSuitC), true);
  assert.equal(areSimilarHeadlines(usSuitA, usSuitD), true);

  // 3. Korean fullwidth 840㎿ vs 840MW & KEPCO/Hanwha cross-lingual SMR partnership
  const krWindA = '서부발전, 시네라 리뉴어블과 840MW 여수 문도 해상풍력 공동 개발';
  const krWindB = '서부발전, 대만 시네라와 여수 거문도 해상풍력 840㎿ 공동개발 - 충청뉴스';
  assert.equal(areSimilarHeadlines(krWindA, krWindB), true);

  const krSmr = '한전기술-한화오션, 해양SMR 기반 ‘부유식 원전’ 개발 본격화';
  const enSmr = 'KEPCO E&C to Team Up with Hanwha Ocean to Develop SMR-Powered FNPP';
  assert.equal(areSimilarHeadlines(krSmr, enSmr), true);

  // 4. Conflict guard prevents false merges across different regions/capacities/projects
  assert.equal(
    areSimilarHeadlines(
      'China connects 500 MW offshore wind farm in Guangdong - Renewables Now',
      usSuitD
    ),
    false
  );
  assert.equal(areSimilarHeadlines(orstedA, krWindA), false);
  assert.equal(
    haveConflictingStoryAnchors(
      'China connects 500 MW offshore wind farm in Guangdong',
      'Ørsted Secures 840MW for New Offshore Wind Farm Off Taiwan'
    ),
    true
  );
});

test('multinational developers outside Taiwan and foreign-market headlines are excluded from Taiwan regional tag', () => {
  const nonTwCases = [
    {
      title: 'Northland Power (NPIFF) Sells Two New York Wind Assets to InfraRed for $110M Cash - GuruFocus',
      source: 'GuruFocus',
      summary: 'Northland Power sells New York wind assets; Northland also operates Hai Long in Taiwan.',
    },
    {
      title: 'Northland Power sells NY wind assets for ~$110M - Investing.com',
      source: 'Investing.com',
      summary: 'Northland Power sells NY wind assets for ~$110M Investing.com',
    },
    {
      title: "Peterson Energies Wins Dual Contracts for RWE and TotalEnergies' OranjeWind - Offshore Wind",
      source: 'Offshore Wind',
      summary: 'Contracts awarded for RWE and TotalEnergies Dutch wind farm.',
    },
    {
      title: '道達爾能源槓上德國！離岸風電投資恐喊停',
      source: 'WindTAIWAN',
      summary: 'TotalEnergies slams German offshore wind auction framework.',
    },
    {
      title: '#美國 8 州針對 #離岸風電 協議控告 #川普 政府！要求撤銷聯邦以 11 億美元向德國萊茵集團買回海域租賃權的決定。',
      source: 'Facebook',
      summary: 'US lawsuit over RWE offshore lease payout.',
    },
    {
      title: '占全球逾半！陸離岸風電裝置容量突破5000萬瓩「已建完整產業鏈」 - UDN',
      source: 'UDN',
      summary: '占全球逾半！陸離岸風電裝置容量突破5000萬瓩「已建完整產業鏈」 UDN',
    },
    {
      title: '天豐新能源Gennaker 離岸風場 迎來重大工程里程碑！',
      source: 'Facebook',
      summary: 'Skyborn位於德國波羅的海的 Gennaker 離岸風場，總裝置容量達 976.5 MW。',
    },
  ];

  for (const c of nonTwCases) {
    const sc = scoreTaiwanRelevance(c, { strongGatePassed: true });
    assert.ok(sc < 2, `Expected non-TW article to score < 2, got ${sc} for: ${c.title}`);
  }

  // Genuine Taiwan articles with multinational developers must still clear >= 2
  const twCases = [
    {
      title: 'Northland Power advances Hai Long offshore wind farm in Taiwan - Offshore Wind',
      source: 'Offshore Wind',
      summary: 'Hai Long 1022 MW offshore wind project off Changhua progresses.',
    },
    {
      title: '風睿能源旗下「海盛風電」(Formosa 4) 工程進度已完成 30%',
      source: 'EnergyOMNI 全能源',
      summary: 'Formosa 4 offshore wind project targets 2028 grid connection.',
    },
  ];
  for (const c of twCases) {
    const sc = scoreTaiwanRelevance(c, { strongGatePassed: true });
    assert.ok(sc >= 2, `Expected genuine TW article to score >= 2, got ${sc} for: ${c.title}`);
  }

  // Korean foreign-market headline featuring global developer in Korean must not bleed into Korea
  assert.ok(
    scoreKoreaRelevance(
      {
        title: '오스테드, 대만 3-3 해상풍력 840MW 사업권 수주',
        source: '전기신문',
        summary: '오스테드가 대만 해상풍력 입찰에서 승리했다.',
      },
      { strongGatePassed: true, publisherRegion: 'korea' }
    ) < 2
  );
});
