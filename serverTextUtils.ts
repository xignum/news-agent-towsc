import type { ArticleFeature, TopicTag } from './src/types.ts';

export const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
export const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&aring;/g, 'å')
    .replace(/&oslash;/g, 'ø')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

export function cleanSummary(raw: string | undefined, isMemberPaywallHint = false): string {
  if (!raw) {
    return isMemberPaywallHint
      ? 'Members-only briefing — open link to view on Korea Wind Intelligence.'
      : 'No summary available.';
  }
  const clean = decodeHtmlEntities(raw.replace(/<[^>]*>?/gm, ' '))
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) {
    return isMemberPaywallHint
      ? 'Members-only briefing — open link to view on Korea Wind Intelligence.'
      : 'No summary available.';
  }
  return clean;
}

export function detectLanguage(text: string): 'en' | 'zh' | 'ja' | 'ko' {
  if (/[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/.test(text)) {
    return 'ko';
  }
  if (/[\u3040-\u309f\u30a0-\u30ff]/.test(text)) {
    return 'ja';
  }
  if (/[\u4e00-\u9fa5]/.test(text)) {
    return 'zh';
  }
  return 'en';
}

export function normalizeFeedSourceName(rawSource: string, feedUrl?: string): string {
  const s = rawSource.trim();
  if (/Wind Power News & Analysis/i.test(s) || /windpowermonthly\.com/i.test(feedUrl || '')) {
    return 'Windpower Monthly';
  }
  if (/Wind Energy Archives/i.test(s) || /cleantechnica\.com/i.test(feedUrl || '')) {
    return 'CleanTechnica';
  }
  if ((s === 'News' && /gwec\.net/i.test(feedUrl || '')) || /gwec\.net/i.test(feedUrl || '')) {
    return 'GWEC';
  }
  if (/REVE News of the wind/i.test(s) || /evwind\.es/i.test(feedUrl || '')) {
    return 'REVE';
  }
  if (/Latest Wind Energy News/i.test(s) || /windfair\.net/i.test(feedUrl || '')) {
    return 'Windfair';
  }
  if (/Windpower Engineering/i.test(s) || /WindpowerEngineering/i.test(feedUrl || '')) {
    return 'Windpower Engineering';
  }
  if (/TD World/i.test(s) || /tdworld\.com/i.test(feedUrl || '')) {
    return 'T&D World';
  }
  if (/Utility Dive/i.test(s)) return 'Utility Dive';
  if (/TechNews/i.test(s)) return 'TechNews';
  if (/中央社即時新聞/.test(s)) return '中央社';
  if (/公視新聞網/.test(s) || /news\.pts\.org\.tw/i.test(feedUrl || '')) return '公視新聞網 PTS';
  if (/報導者/.test(s) || /twreporter\.org/i.test(feedUrl || '')) return '報導者 The Reporter';
  if (/經濟日報/.test(s) || /money\.udn\.com/i.test(feedUrl || '')) return '經濟日報';
  if (/聯合新聞網/.test(s) || /udn\.com\/rssfeed/i.test(feedUrl || '')) return 'UDN 聯合新聞網';
  if (/自由時報|自由財經/.test(s) || /ltn\.com\.tw/i.test(feedUrl || '')) return '自由財經';
  if (/經濟部能源署/.test(s) || /moeaea\.gov\.tw/i.test(feedUrl || '')) {
    return /ea01\.moeaea\.gov\.tw/i.test(feedUrl || '') ? '風力發電單一服務窗口' : '經濟部能源署';
  }
  if (/航港局|Maritime Port Bureau/i.test(s) || /motcmpb\.gov\.tw/i.test(feedUrl || '')) {
    return '交通部航港局';
  }
  if (/energy-omni\.com/i.test(feedUrl || '') || /EnergyOMNI/i.test(s)) return 'EnergyOMNI 全能源';
  if (/info\.poxa\.io/i.test(feedUrl || '') || /POXA/i.test(s)) return 'POXA Energy';
  if (/reccessary\.com/i.test(feedUrl || '') || /Reccessary/i.test(s)) return 'Reccessary';
  if (/trec\.org\.tw/i.test(feedUrl || '') || /T-REC/i.test(s)) return 'T-REC 憑證中心';
  if (/storm\.mg/i.test(feedUrl || '') || /風傳媒/.test(s)) return '風傳媒';
  if (/에너지신문/.test(s)) return '에너지신문';
  if (/전기신문/.test(s)) return '전기신문';
  if (/투데이에너지/.test(s)) return '투데이에너지';
  if (/이투뉴스/.test(s)) return '이투뉴스';
  if (/スマートジャパン/.test(s) || /smartjapan/i.test(feedUrl || '')) return 'Smart Japan';
  if (/asia\.nikkei\.com/i.test(feedUrl || '')) return 'Nikkei Asia';
  if (/ft\.com/i.test(feedUrl || '')) return 'Financial Times';
  if (/about\.bnef\.com/i.test(feedUrl || '')) return 'BloombergNEF';
  if (/carbonbrief\.org/i.test(feedUrl || '')) return 'Carbon Brief';
  if (/energymonitor\.ai/i.test(feedUrl || '')) return 'Energy Monitor';
  if (/energyconnects\.com/i.test(feedUrl || '')) return 'EnergyConnects';
  if (/oedigital\.com/i.test(feedUrl || '')) return 'OE Digital';
  if (/offshore-mag\.com/i.test(feedUrl || '')) return 'Offshore Magazine';
  if (/offshore-technology\.com/i.test(feedUrl || '')) return 'Offshore Technology';
  if (/power-technology\.com/i.test(feedUrl || '')) return 'Power Technology';
  if (/nsenergybusiness\.com/i.test(feedUrl || '')) return 'NS Energy';
  if (/windeurope\.org/i.test(feedUrl || '')) return 'WindEurope';
  if (/cleanenergywire\.org/i.test(feedUrl || '')) return 'Clean Energy Wire';
  if (/maritime-executive\.com/i.test(feedUrl || '')) return 'Maritime Executive';
  if (/marinelink\.com/i.test(feedUrl || '')) return 'MarineLink';
  if (/shipuniverse\.com/i.test(feedUrl || '')) return 'ShipUniverse';
  if (/seatrade-maritime\.com/i.test(feedUrl || '')) return 'Seatrade Maritime';
  if (/insideclimatenews\.org/i.test(feedUrl || '')) return 'Inside Climate News';
  if (/powermag\.com/i.test(feedUrl || '')) return 'POWER Magazine';
  if (/rtoinsider\.com/i.test(feedUrl || '')) return 'RTO Insider';
  if (/latitudemedia\.com/i.test(feedUrl || '')) return 'Latitude Media';
  if (/nytimes\.com/i.test(feedUrl || '')) return 'The New York Times';
  if (/ettoday/i.test(feedUrl || '') || /ETtoday/i.test(s)) return 'ETtoday 財經';
  if (/tw\.stock\.yahoo\.com/i.test(feedUrl || '')) return 'Yahoo 奇摩股市';
  if (/topics\.amcham\.com\.tw/i.test(feedUrl || '')) return 'Taiwan Business Topics';
  if (/mt\.co\.kr/i.test(feedUrl || '') || /머니투데이/.test(s)) return '머니투데이';
  if (/segye\.com/i.test(feedUrl || '') || /세계일보/.test(s)) return '세계일보';
  if (/newstapa\.org/i.test(feedUrl || '') || /뉴스타파/.test(s)) return '뉴스타파';
  if (/yna\.co\.kr/i.test(feedUrl || '') || /연합뉴스/.test(s)) return '연합뉴스';
  if (/etnews\.com/i.test(feedUrl || '') || /전자신문/.test(s)) return '전자신문';
  if (/hankyung\.com/i.test(feedUrl || '') || /한국경제/.test(s)) return '한국경제';
  if (/energydaily\.co\.kr/i.test(feedUrl || '') || /에너지데일리/.test(s)) return '에너지데일리';
  if (/businesskorea\.co\.kr/i.test(feedUrl || '')) return 'Business Korea';
  if (/koreaherald\.com/i.test(feedUrl || '')) return 'Korea Herald';
  if (/xtech\.nikkei\.com/i.test(feedUrl || '')) return '日経xTECH';
  if (/japantimes\.co\.jp/i.test(feedUrl || '')) return 'The Japan Times';
  if (/nhk\.or\.jp/i.test(feedUrl || '')) return 'NHK News';
  return s;
}

export function cleanSource(rawSource: string | undefined, title: string, feedUrl?: string): string {
  if (rawSource && !rawSource.includes('Google') && !rawSource.includes('http')) {
    return normalizeFeedSourceName(rawSource, feedUrl);
  }
  const dashIndex = title.lastIndexOf(' - ');
  if (dashIndex !== -1 && dashIndex < title.length - 3) {
    return title.substring(dashIndex + 3).trim();
  }
  return rawSource ? normalizeFeedSourceName(rawSource, feedUrl) : 'Offshore Wind News';
}

export const DEDICATED_WIND_FEED_URL =
  /(?:offshorewind\.biz|koreawindintel\.com|windtaiwan\.com|ea01\.moeaea\.gov\.tw|windpowermonthly\.com|WindpowerEngineering|cleantechnica\.com\/category\/clean-power\/wind-energy|gwec\.net|evwind\.es|windfair\.net|windpowernl\.com|windeurope\.org|insideclimatenews\.org\/tags\/offshore-wind)/i;

export const WIND_STRONG =
  /離岸風|離岸風場|離岸風電|離岸風機|離岸風能|离岸风电|离岸风场|离岸风力|風電場|風電|风电场|風力發電|风力发电|浮動式風|浮式風|浮式风电|水下基礎|風機葉片|區塊開發|沃旭|風睿|渢妙|大彰化|彰芳|西島|台電二期|東方風能|台船環海|興達海基|世紀風電|世紀能源|台灣風電|洋上風力|洋上風車|着床式洋上|浮体式洋上|風力発電|再エネ海域利用法|해상풍력|부유식\s*(?:해상)?풍력|풍력발전|풍력단지|풍력터빈|해상풍력\s*특별법|offshore[\s-]+wind|floating[\s-]+(?:offshore[\s-]+)?wind|\bOWFs?\b|wind[\s-]+farms?|wind[\s-]+turbines?|wind[\s-]+power|wind[\s-]+energy|monopiles?|jacket\s+foundations?|\bWTIVs?\b|\bnacelles?\b|array\s+cables?|\bHVDC\b|\bAR7\b|offshore\s+substations?|crew\s+transfer\s+vessels?|service\s+operation\s+vessels?|cable[- ]?lay(?:ing)?\s+vessels?|Changhua\s+offshore|Greater\s+Changhua|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|\bGippsland\b|Siemens\s+Gamesa|\bVestas\b|GE\s+Vernova|\bMingyang\b|\bMing\s+Yang\b|\bGoldwind\b|\bOrsted\b|\bØrsted\b|\bSynera\b|CS\s+Wind|씨에스윈드|SeAH\s+Wind|세아윈드|\bFengmiao\b|\bZhong\s*Neng\b|\bFormosa\s*[1-4]\b|\bNordlicht\b|\bBandibuli\b/i;

export const AMBIGUOUS_WIND_TERMS =
  /(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|天力|金豐|永冠|世紀鋼|森崴|台船|上緯|海龍|允能|海盛|又德|海鼎|北陸能源|海纜|海底電纜|佈纜|布纜|海事工程|綠電交易|企業購電|購售電|綠電轉供|綠電分售|綠電採購|再生能源憑證|\bT-REC\b|秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|レノバ|신안|안마|울산|반딧불이|귀신고래|해울이|두산에너빌리티|한화오션|에퀴노르|\bCTV\b|\bSOV\b|\bCSOV\b|\bsubstations?\b|\bRWE\b|\bJERA\b|\bRenova\b|\bTEPCO\b|\bMarubeni\b|\bDoosan\b|\bEquinor\b|\bIberdrola\b|\bVattenfall\b|\bNorthland\b|\bCorio\b|\bSkyborn\b|\bBOEM\b|Crown\s+Estate|\bCPPA\b|\bHai\s+Long\b|\bYunneng\b/i;

export const WIND_CONTEXT =
  /離岸風|離岸|离岸|風電|風力發電|風力発電|浮動式風|浮式風|(?<![排抽送吹通冷暖電])風機|\bwind\b|wind[\s-]*(?:farm|power|energy|turbine)|해상풍력|부유식\s*풍력|풍력|양상|洋上風力|洋上風車|turbines?/i;

export const WEATHER_NOISE =
  /颱風|台風|陣風|強風|暴風|熱帶低氣壓|\d+級風?|\btyphoon\b|\bhurricane\b|\bcyclone\b/i;

const LEASE_SALE_PATTERN = /\blease\s+sales?\b/i;
const OIL_GAS_NOISE = /\b(?:oil(?:\s+and|\s*&)?\s+gas|oilfield|drilling|petroleum|crude|coal)\b/i;

export interface WindGateResult {
  passed: boolean;
  strongMatch: boolean;
  ambiguousMatch: boolean;
}

export function evaluateWindGate(text: string): WindGateResult {
  const strongMatch =
    WIND_STRONG.test(text) ||
    (LEASE_SALE_PATTERN.test(text) && !OIL_GAS_NOISE.test(text));
  const ambiguousMatch =
    !strongMatch &&
    AMBIGUOUS_WIND_TERMS.test(text) &&
    WIND_CONTEXT.test(text) &&
    !WEATHER_NOISE.test(text);
  return {
    passed: strongMatch || ambiguousMatch,
    strongMatch,
    ambiguousMatch,
  };
}

export function passesWindGate(text: string): boolean {
  return evaluateWindGate(text).passed;
}

// Keep WIND_CORE_KEYWORDS exported as WIND_STRONG for any external callers
export const WIND_CORE_KEYWORDS = WIND_STRONG;

export const WIND_HEADLINE_STRONG =
  /離岸風|离岸风|風電|風力發電|風力発電|洋上風力|洋上風車|해상풍력|풍력발전|풍력단지|浮動式風|浮式風|區塊開發|沃旭|風睿|渢妙|大彰化|彰芳|西島|台電二期|世紀風電|東方風能|台船環海|再エネ海域利用法|해상풍력\s*특별법|offshore[\s-]+wind|floating[\s-]+(?:offshore[\s-]+)?wind|wind[\s-]+farm|wind[\s-]+turbine|\bOWFs?\b|\bAR7\b|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|\bGippsland\b|Changhua\s+offshore|Greater\s+Changhua|Siemens\s+Gamesa|\bVestas\b|GE\s+Vernova|\bOrsted\b|\bØrsted\b|\bSynera\b|\bFengmiao\b|\bNordlicht\b|\bBandibuli\b/i;

export const NON_WIND_ENERGY_KEYWORDS =
  /太陽能|太陽光電|光電廠|光電案場|浮式光電|海上光電|漁電共生|農電|水力發電|小水力|抽蓄|地熱|生質能|氫能|氨能|核電|核能|核四|核三|核二|太陽光発電|メガソーラー|ペロブスカイト|バイオマス|原発|原子力|태양광|수력|양수|지열|바이오매스|그린수소|수소\s*발전|원전|원자력|solar|photovoltaic|\bsolar\s+pv\b|\bpv\s+(?:plant|farm|module|capacity|power|project|panel)\b|hydropower|hydroelectric|pumped\s+hydro|geothermal|biomass|biogas|nuclear\s+(?:power|plant|reactor|energy)|green\s+hydrogen/i;

const ONSHORE_INFRA_ONLY =
  /\bonshore\s+(?:substation|converter|cable|grid|landing|interconnect(?:ion)?|terminal|trench|vault|facility|hub|route|connection)\b/gi;

const ONSHORE_ONLY_KEYWORDS =
  /\bonshore\b|陸域風電|陸上風電|陸上風力|陸上風車|육상\s*풍력|陆上风电|陆域风电/i;

const OFFSHORE_OR_FLOATING_MARKER =
  /offshore|floating|subsea|monopile|jacket\s+foundation|\bwtiv\b|\bcsov\b|\bsov\b|\bctv\b|\bowf\b|\bhvdc\b|\bar7\b|array\s+cable|nacelle|離岸|離岸風|离岸|浮動式|浮式|水下基礎|海纜|海底電纜|洋上|浮体式|着床式|再エネ海域利用法|해상|부유식|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|Gippsland|Changhua|Greater\s+Changhua|Hai\s+Long|Fengmiao|Yunneng|Zhong\s*Neng|大彰化|海龍|渢妙|允能|彰芳|西島|海盛|又德|海鼎/i;

export function isOnshoreOnlyArticle(text: string): boolean {
  const withoutOnshoreInfra = text.replace(ONSHORE_INFRA_ONLY, ' ');
  if (!ONSHORE_ONLY_KEYWORDS.test(withoutOnshoreInfra)) {
    return false;
  }
  return !OFFSHORE_OR_FLOATING_MARKER.test(text);
}

export const JUNK_TITLES = /^(新聞|頭條新聞|即時頭條|財經資訊.*)$/;

export function classifyArticleTopics(
  title: string,
  summary: string,
  rawCategories: string[] = []
): TopicTag[] {
  const scores = new Map<TopicTag, number>();
  const addScore = (tag: TopicTag, pts: number) => {
    scores.set(tag, (scores.get(tag) || 0) + pts);
  };

  const text = `${title} ${summary}`;
  const isWindHeadline = WIND_HEADLINE_STRONG.test(title) || evaluateWindGate(title).passed;
  const isNonWindHeadline = NON_WIND_ENERGY_KEYWORDS.test(title);
  const hasAnyWind = evaluateWindGate(text).passed;
  const hasNonWind = NON_WIND_ENERGY_KEYWORDS.test(text);
  const isPrimarilyNonWind =
    (isNonWindHeadline && !isWindHeadline) || (hasNonWind && !hasAnyWind);

  if (isPrimarilyNonWind) {
    addScore('Non-Wind', 8);
  }

  for (const rawCat of rawCategories) {
    const c = rawCat.toLowerCase();
    if (/floating/.test(c)) addScore('Floating Wind', 5);
    if (/authorit|government|policy|regulat|ministry|政策解析/.test(c)) {
      addScore('Government & Policy', 4);
    }
    if (/planning|permitting|tender|auction|cfd/.test(c)) {
      addScore('Tenders & Permitting', 4);
    }
    if (/vessel|maritime|shipping|cable-lay|installation vessel|port/.test(c)) {
      addScore('Vessel & Maritime', 5);
    }
    if (/business|finance|investment|ppa|cppa|offtake|綠電/.test(c)) {
      addScore('Finance & CPPA', 4);
    }
    if (!isPrimarilyNonWind && /wind farm|project update/.test(c)) {
      addScore('Wind Farm Update', 3);
    }
    if (/foundation|turbine|cable|supply chain|installation|epc|contract|產業動態/.test(c)) {
      addScore('Supply Chain & Contracts', 4);
    }
    if (/substation|grid|storage|bess/.test(c)) addScore('Grid & Storage', 4);
  }

  if (
    /浮動式|浮式風|浮動平台|浮式風機|示範風場|半潛式|張力腿|動態海纜|深水區|浮体式|浮体|부유식|floating\s+(?:offshore\s+)?wind|semi-submersible|\bspar\b|\btlp\b|dynamic\s+cable|mooring/i.test(
      text
    )
  ) {
    addScore('Floating Wind', 5);
  }

  if (
    /經濟部|能源署|產發署|行政院|環境部|交通部|海委會|海保署|標準局|標檢局|國發會|立法院|立院|單一服務窗口|政府|部長|次長|經濟部長|官員|政策|法規|條例|電業法|國產化|在地化|躉購|保底|併網展延|放寬|放行|補貼|能源轉型|二次能源轉型|淨零|賴建信|郭智輝|龔明鑫|経産省|経済産業省|国交省|国土交通省|環境省|再エネ海域利用法|促進区域|有望区域|制度|補助金|産業通商資源部|산업통상자원부|산업부|해수부|국회|특별법|정책|규제|국산화|government|gov't|ministry|minister|moea|motie|meti|mlit|doe|boem|crown\s+estate|european\s+commission|authority|authorities|regulator|regulatory|policy|policies|legislation|subsidy|localization|local\s+content|energy\s+transition|president|mayor/i.test(
      text
    )
  ) {
    addScore('Government & Policy', 4);
  }

  if (
    /區塊開發|Round\s*3\.[1-4]|R3\.[1-4]|區塊\s*3-[1-4]|\bAR7\b|lease\s+sales?|2\+1|選商|選商規則|競標|招標|決標|開標|流標|截標|標案|投標|得標金額|政府電子採購網|開發權|籌設許可|電業執照|容許使用|環評|環差|環境影響評估|環評書件|海纜上岸|審查|許可|行政契約|申設|代墊工程款|優分析|UAnalyze|公募|ラウンド|第[1234]弾|事業者選定|環境アセス|アセスメント|占有許可|입찰|경쟁입찰|공모|고정가격계약|환경영향평가|발전사업허가|공유수면|auction|tender|bid\b|bidding|bid\s+review|cfd|permitting|permit|consent|consenting|planning|allocation|lease\s+auction|site\s+exclusivity|eia\b|round\s*[1-4]/i.test(
      text
    )
  ) {
    addScore('Tenders & Permitting', 4);
  }

  if (
    /航港局|漁業署|礙航公告|航船布告|航行安全|航行空間|航道|海事工程|風電維運船|安裝船|佈纜船|布纜船|敷設船|工作船|維運船|工程船|風電船|運輸船|船舶|造船|船廠|海上模擬|動態定位|動態補償棧橋|東方風能|Orient Wind Power|Orient Adventurer|嘉時航運|MP Wind Archer|\bPKR\b|台船環海|\bCDWE\b|SEAONICS|翡翠輪|Green Jade|台中港|台北港|興達港|高雄港|安平港|港埠|作業船|SEP船|港湾|基地港|설치선|전용항만|조선소|\bwtiv\b|\bsov\b|\bcsov\b|\bctv\b|vessel|cable[- ]?lay(?:ing)?\s+vessel|service\s+operation\s+vessel|offshore\s+support\s+vessel|crew\s+transfer\s+vessel|heavy[- ]?lift|shipyard|maritime|navigation\s+warning|exclusion\s+zone|gangway/i.test(
      text
    )
  ) {
    addScore('Vessel & Maritime', 5);
  }

  if (
    /聯貸|融資|融保|專案融資|綠色金融|貸款|綠電交易|企業購電|買綠電|購售電|綠電轉供|綠電分售|綠電採購|綠市集|餘電|電力交易市場|輔助服務|電力週報|\bT-REC\b|再生能源憑證|憑證中心|\bPOXA\b|璞克斯|\bRE100\b|\bAIDC\b|資料中心|半導體|台積電|\bTSMC\b|併購|入股|股權|外資投資|發債|綠色債|ファイナンス|プロジェクトファイナンス|出資|買収|株式|撤退|採算|\bPF\b|프로젝트 파이낸싱|투자|지분|인수|금융|전력구매계약|\bREC\b|finan|loan|acquire|acquisition|stake|equity|\bfund(?:s|ing)?\b|cppa|\bppa\b|offtake|green\s+power|wheeling|revenue|earnings|\bbank(?:ing|s)?\b|credit/i.test(
      text
    )
  ) {
    addScore('Finance & CPPA', 4);
  }

  if (
    /公開資訊觀測站|海洋科技產業創新專區|MTIC|重訊|在手訂單|世紀鋼|世紀風電|世紀能源|永冠|森崴|台船|CSBC|DEME|興達海基|上緯|華新麗華|Walsin|NKT|大亞|天力|金豐|東元|中興電|華城|亞力電機|台朔重工|銘榮元|水下基礎|套筒|單樁|管架式|塔架|鋼構|葉片|(?<![排抽送吹通冷暖電])風機|變壓器|海纜|海底電纜|海纜廠|海底電纜廠|採購|合約|得標|訂單|供應鏈|供應商|サプライチェーン|モノパイル|ジャケット|基礎|海底ケーブル|風車|ブレード|ナセル|受注|계약|수주|공급망|터빈|하부구조물|모노파일|재킷|해저케이블|두산에너빌리티|한화오션|씨에스윈드|세아윈드|foundation|turbine|cable|epc|contract|supply\s+chain|manufacturer|monopile|jacket\s+foundation|nacelle|array\s+cable|blade|tower|geotechnical|subsea|siemens\s+gamesa|vestas|doosan|hanwha|hyundai|cs\s+wind/i.test(
      text
    )
  ) {
    addScore('Supply Chain & Contracts', 3);
  }

  if (
    /併網|併聯點|電網|電網強韌|變電站|升降壓站|輸電|配電|饋線|儲能|E-dReg|系統連系|送電網|送電線|連系線|変電所|蓄電池|電力網|계통|전력망|송전|변전소|에너지저장|ESS|substation|grid|transmission|interconnect|storage|\bbess\b|curtailment|\bHVDC\b/i.test(
      text
    )
  ) {
    addScore('Grid & Storage', 3);
  }

  if (
    !isPrimarilyNonWind &&
    /商轉|完工|併聯|全數併網|併網目標|安裝|吊裝|運維|維運|開工|動工|離岸風場|風電場|海龍|渢妙|大彰化|彰芳|西島|中能風場|中能離岸|允能|海洋風電|台電二期|海盛|又德|海鼎|EnergyOMNI|全能源|運転開始|着工|建設|保守|点検|洋上風力発電所|준공|착공|상업운전|가동|단지|운영|유지보수|wind[\s-]+farm|installation|installed|commissioned|commissioning|full\s+capacity|full\s+throttle|operation|o&m|construction|milestone|remediation|bandibuli|dogger\s+bank|nordlicht|hornsea|vineyard\s+wind|empire\s+wind|baltic\s+power|scotwind|gippsland/i.test(
      text
    )
  ) {
    addScore('Wind Farm Update', 3);
  }

  const ranked = Array.from(scores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .slice(0, 3);

  if (ranked.length === 0) {
    return isPrimarilyNonWind ? ['Non-Wind'] : ['Wind Farm Update'];
  }
  return ranked;
}

export const ENTITY_FEATURE_PATTERNS: {
  key: string;
  label: string;
  pattern: RegExp;
}[] = [
  { key: 'entity:hai_long', label: 'Hai Long / 海龍', pattern: /海龍|\bHai\s+Long\b/i },
  { key: 'entity:fengmiao', label: 'Fengmiao / 渢妙', pattern: /渢妙|\bFengmiao\b/i },
  { key: 'entity:greater_changhua', label: 'Greater Changhua / 大彰化', pattern: /大彰化|Greater\s+Changhua|Changhua\s+offshore/i },
  { key: 'entity:formosa', label: 'Formosa / 海洋風電', pattern: /海洋風電|\bFormosa\s*[1-4]\b/i },
  { key: 'entity:yunneng', label: 'Yunneng / 允能', pattern: /允能|\bYunneng\b/i },
  { key: 'entity:zhong_neng', label: 'Zhong Neng / 中能', pattern: /(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|\bZhong\s*Neng\b/i },
  { key: 'entity:changfang_xidao', label: 'Changfang-Xidao / 彰芳西島', pattern: /彰芳|西島|\bChangfang\b|\bXidao\b/i },
  { key: 'entity:taipower_p2', label: 'Taipower Phase 2 / 台電二期', pattern: /台電二期/i },
  { key: 'entity:haisheng', label: 'Haisheng / 海盛', pattern: /海盛/i },
  { key: 'entity:haiding', label: 'Haiding / 海鼎', pattern: /海鼎/i },
  { key: 'entity:orsted', label: 'Ørsted / 沃旭', pattern: /沃旭|\bOrsted\b|\bØrsted\b/i },
  { key: 'entity:synera', label: 'Synera / 風睿', pattern: /風睿|\bSynera\b/i },
  { key: 'entity:cip', label: 'CIP / 哥本哈根基礎建設', pattern: /\bCIP\b|哥本哈根基礎建設/i },
  { key: 'entity:northland', label: 'Northland / 北陸能源', pattern: /北陸能源|\bNorthland\b/i },
  { key: 'entity:rwe', label: 'RWE / 萊茵', pattern: /\bRWE\b|萊茵再生能源|萊茵集團/i },
  { key: 'entity:edf', label: 'EDF / 法電', pattern: /\bEDF\b|法國電力|法電/i },
  { key: 'entity:corio', label: 'Corio / 科理歐', pattern: /\bCorio\b|科理歐/i },
  { key: 'entity:jera', label: 'JERA / 捷熱', pattern: /\bJERA\b|捷熱/i },
  { key: 'entity:century_wind', label: 'Century Wind / 世紀鋼', pattern: /世紀鋼|世紀風電|世紀能源|Century\s+Wind|Century\s+Energy/i },
  { key: 'entity:shinfox', label: 'Shinfox / 森崴', pattern: /森崴|\bShinfox\b/i },
  { key: 'entity:yeong_guan', label: 'Yeong Guan / 永冠', pattern: /永冠|Yeong\s+Guan/i },
  { key: 'entity:dong_fang', label: 'Dong Fang / 東方風能', pattern: /東方風能|Dong\s+Fang|Orient\s+Wind\s+Power|Orient\s+Adventurer/i },
  { key: 'entity:pkr', label: 'PKR Offshore / 嘉時航運', pattern: /嘉時航運|MP\s+Wind\s+Archer|\bPKR\b/i },
  { key: 'entity:cdwe', label: 'CDWE / 台船環海', pattern: /台船環海|台船|\bCSBC\b|\bCDWE\b/i },
  { key: 'entity:hsinda', label: 'Hsinda Marine / 興達海基', pattern: /興達海基/i },
  { key: 'entity:swancor', label: 'Swancor / 上緯', pattern: /上緯|\bSwancor\b/i },
  { key: 'entity:tien_li', label: 'Tien Li / 天力', pattern: /天力/i },
  { key: 'entity:walsin', label: 'Walsin & NKT / 華新麗華', pattern: /華新麗華|\bNKT\b/i },
  { key: 'entity:fortune_elec', label: 'Fortune Electric / 華城', pattern: /華城/i },
  { key: 'entity:teco', label: 'TECO / 東元', pattern: /東元/i },
  { key: 'entity:chem', label: 'CHEM / 中興電', pattern: /中興電/i },
  { key: 'entity:zonal_dev', label: 'Zonal Dev / 區塊開發', pattern: /區塊開發|Round\s*3\.[1-4]|R3\.[1-4]|區塊\s*3-[1-4]/i },
  { key: 'entity:localization', label: 'Localization / 國產化', pattern: /國產化|localization|local\s+content/i },
  { key: 'entity:moea_ea', label: 'MOEA & EA / 經濟部能源署', pattern: /經濟部|能源署|產發署|\bMOEA\b/i },
  { key: 'entity:motcmpb_fa', label: 'MOTCMPB & FA / 航港局·漁業署', pattern: /航港局|漁業署|礙航公告/i },
  { key: 'entity:moenv', label: 'MOENV EIA / 環境部環評', pattern: /環境部|環評/i },
  { key: 'entity:taipower', label: 'Taipower / 台電', pattern: /台電|\bTaipower\b/i },
  { key: 'entity:tsmc', label: 'TSMC / 台積電', pattern: /台積電|\bTSMC\b/i },
  { key: 'entity:cppa', label: 'CPPA & T-REC / 購售電與憑證', pattern: /\bCPPA\b|\bPPA\b|購售電|綠電交易|企業購電|綠電轉供|\bT-REC\b|再生能源憑證|\bRE100\b/i },
  { key: 'entity:floating', label: 'Floating Wind / 浮動式', pattern: /浮動式風|浮式風|floating\s+(?:offshore\s+)?wind/i },
  { key: 'entity:ports', label: 'Ports / 港口基建', pattern: /台中港|台北港|興達港|高雄港|安平港|馬公港/i },
  { key: 'entity:solar_pv', label: 'Solar PV / 太陽能光電', pattern: /太陽能|太陽光電|光電廠|光電案場|太陽光|メガソーラー|태양광|solar|photovoltaic/i },
  { key: 'entity:nuclear', label: 'Nuclear / 核能', pattern: /核電|核能|原発|原子力|원전|nuclear\s+(?:power|plant|reactor|energy)/i },
  { key: 'entity:hydro', label: 'Hydro / 水力', pattern: /水力|抽蓄|수력|양수|hydropower|hydroelectric/i },
  { key: 'entity:tepco', label: 'TEPCO / 東京電力', pattern: /\bTEPCO\b|東京電力|東電/i },
  { key: 'entity:renova', label: 'Renova / レノバ', pattern: /\bRenova\b|レノバ/i },
  { key: 'entity:mitsubishi', label: 'Mitsubishi / 三菱商事', pattern: /Mitsubishi|三菱商事/i },
  { key: 'entity:marubeni', label: 'Marubeni / 丸紅', pattern: /\bMarubeni\b|丸紅/i },
  { key: 'entity:sumitomo', label: 'Sumitomo / 住友商事', pattern: /\bSumitomo\b|住友商事/i },
  { key: 'entity:eneos', label: 'ENEOS', pattern: /\bENEOS\b/i },
  { key: 'entity:meti', label: 'METI / 経産省', pattern: /\bMETI\b|経産省|経済産業省/i },
  { key: 'entity:akita', label: 'Akita / 秋田', pattern: /\bAkita\b|\bNoshiro\b|\bYurihonjo\b|秋田|能代|由利本荘/i },
  { key: 'entity:choshi', label: 'Choshi / 銚子', pattern: /\bChoshi\b|銚子/i },
  { key: 'entity:ishikari', label: 'Ishikari / 石狩', pattern: /\bIshikari\b|石狩/i },
  { key: 'entity:goto', label: 'Goto / 五島', pattern: /\bGoto\b|五島/i },
  { key: 'entity:kepco', label: 'KEPCO / 한전', pattern: /\bKEPCO\b|한전|한국전력/i },
  { key: 'entity:doosan', label: 'Doosan / 두산에너빌리티', pattern: /\bDoosan\b|두산에너빌리티/i },
  { key: 'entity:hanwha_ocean', label: 'Hanwha Ocean / 한화오션', pattern: /Hanwha\s+Ocean|한화오션/i },
  { key: 'entity:sk_eco_eternix', label: 'SK / SK이터닉스·에코플랜트', pattern: /SK\s+ecoplant|SK\s+eternix|SK에코플랜트|SK이터닉스/i },
  { key: 'entity:cs_wind', label: 'CS Wind / 씨에스윈드', pattern: /CS\s+Wind|씨에스윈드/i },
  { key: 'entity:seah_wind', label: 'SeAH Wind / 세아윈드', pattern: /SeAH\s+Wind|세아윈드/i },
  { key: 'entity:equinor', label: 'Equinor / 에퀴노르', pattern: /\bEquinor\b|에퀴노르/i },
  { key: 'entity:motie', label: 'MOTIE / 산업부', pattern: /\bMOTIE\b|산업통상자원부|산업부/i },
  { key: 'entity:sinan', label: 'Sinan / 신안', pattern: /\bSinan\b|\bShinan\b|신안/i },
  { key: 'entity:anma', label: 'Anma / 안마', pattern: /\bAnma\b|안마/i },
  { key: 'entity:ulsan', label: 'Ulsan / 울산', pattern: /\bUlsan\b|울산|반딧불이|\bBandibuli\b|\bFirefly\b/i },
  { key: 'entity:siemens_gamesa', label: 'Siemens Gamesa', pattern: /Siemens\s+Gamesa/i },
  { key: 'entity:vestas', label: 'Vestas', pattern: /\bVestas\b/i },
  { key: 'entity:ge_vernova', label: 'GE Vernova', pattern: /GE\s+Vernova/i },
  { key: 'entity:mingyang', label: 'Mingyang / 明陽', pattern: /\bMingyang\b|\bMing\s+Yang\b|明陽/i },
  { key: 'entity:vattenfall', label: 'Vattenfall', pattern: /\bVattenfall\b/i },
  { key: 'entity:boem', label: 'BOEM', pattern: /\bBOEM\b/i },
  { key: 'entity:crown_estate', label: 'Crown Estate', pattern: /Crown\s+Estate/i },
];

export function stripSourceSuffix(title: string): string {
  const parts = title.trim().split(/\s+-\s+|\s*\|\s*/);
  return parts.length > 1 ? parts[0].trim() : title.trim();
}

export function extractArticleFeatures(
  title: string,
  summary: string,
  source: string,
  topics: TopicTag[]
): ArticleFeature[] {
  const features: ArticleFeature[] = [];
  const coreTitle = stripSourceSuffix(title);
  const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = summary.replace(new RegExp(escapedSource + '$'), '').trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  for (const ent of ENTITY_FEATURE_PATTERNS) {
    if (ent.pattern.test(coreText)) {
      features.push({ key: ent.key, label: ent.label, kind: 'entity' });
    }
  }

  for (const topic of topics) {
    features.push({ key: `topic:${topic}`, label: topic, kind: 'topic' });
  }

  if (source) {
    features.push({ key: `source:${source}`, label: source, kind: 'source' });
  }

  return features;
}

const TIER_1_ORIGINALS =
  /^(中央社|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|Reccessary|報導者|公視新聞網|公視|太報|民報|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|Taiwan Business Topics|CommonWealth|上下游|EnergyOMNI|POXA|T-REC|經濟部能源署|風力發電單一服務窗口|交通部航港局|Offshore Wind|OffshoreWind|Korea Wind Intelligence|WindTAIWAN|reNEWS|Recharge|Windpower Monthly|WindEurope|4C Offshore|GWEC|REVE|Windfair|Windpower Engineering|Windpowernl|CleanTechnica|gCaptain|Splash247|Canary Media|Heatmap News|Utility Dive|T&D World|Energy-Storage\.News|EnergyTrend|環境資訊中心|天下雜誌|今周刊|數位時代|風傳媒|鏡週刊|財訊|遠見|DIGITIMES|鉅亨網|MoneyDJ|ETtoday|TVBS|民視|Windtech|Reuters|Bloomberg|BloombergNEF|Nikkei Asia|Financial Times|AP News|Wood Mackenzie|Rystad Energy|S&P Global|Carbon Brief|Energy Monitor|EnergyConnects|OE Digital|Offshore Magazine|Offshore Technology|Power Technology|NS Energy|Energy Voice|Current News|Clean Energy Wire|Euractiv|Riviera|Maritime Executive|MarineLink|ShipUniverse|Lloyd's List|TradeWinds|Seatrade Maritime|E&E News|Inside Climate News|POWER Magazine|RTO Insider|Latitude Media|The New York Times|日本経済新聞|日経|日経xTECH|日刊工業新聞|NHK|朝日新聞|読売新聞|毎日新聞|電気新聞|環境ビジネス|Smart Japan|スマートジャパン|Nikkei|The Japan Times|Japan Times|Kyodo|JWPA|Korea Herald|Korea Times|Business Korea|Yonhap|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|전자신문|전기신문|투데이에너지|이투뉴스|에너지신문|에너지경제신문|에너지데일리)/i;

const AGGREGATORS =
  /yahoo|line today|msn|pchome|cmoney|股市爆料|聚財網|中時新聞網|match生活網|yam|ライブドア|livedoor|naver|네이버/i;

export function getSourcePriority(source: string, feedTier?: 1 | 2 | 3): number {
  if (AGGREGATORS.test(source)) return 1;
  if (TIER_1_ORIGINALS.test(source)) return 3;
  if (feedTier === 1) return 3;
  if (feedTier === 3) return 1;
  return 2;
}

export function extractCoreHeadline(title: string): string {
  let t = title.trim();
  t = t.replace(/^\d{4}\s+[^\s-]+\s*-\s*/, '');
  const parts = t.split(/\s+-\s+|\s*\|\s*/);
  if (parts.length > 1) {
    t = parts[0].trim();
    t = t.replace(/-[^-]*$/, (m) => (m.length < 15 ? '' : m)).trim();
  }
  return t
    .replace(/^【[^】]+】/, '')
    .replace(/^《[^》]+》/, '')
    .replace(/^\[[^\]]+\]/, '')
    .replace(/^[^》]{1,6}》/, '')
    .trim();
}

function getScriptGroup(text: string): 'zh' | 'ja' | 'ko' | 'en' {
  const koCount = (text.match(/[\uac00-\ud7af]/g) || []).length;
  if (koCount >= 3) return 'ko';
  const jaCount = (text.match(/[\u3040-\u30ff]/g) || []).length;
  if (jaCount >= 2) return 'ja';
  const cjkCount = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  if (cjkCount >= 4) return 'zh';
  return 'en';
}

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
}

function getBigrams(str: string): Set<string> {
  const clean = normalizeText(str);
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

const EN_STOP_WORDS = new Set([
  'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or', 'with',
  'by', 'as', 'is', 'are', 'taiwan', 'japan', 'korea', 'south', 'offshore', 'wind', 'farm', 'project',
  'power', 'energy', 'news',
]);

function getEnglishTokens(str: string): Set<string> {
  return new Set(
    str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !EN_STOP_WORDS.has(w))
  );
}

export function areSimilarHeadlines(a: string, b: string): boolean {
  const scriptA = getScriptGroup(a);
  const scriptB = getScriptGroup(b);
  if (scriptA !== scriptB) return false;

  if (scriptA !== 'en') {
    const normA = normalizeText(a);
    const normB = normalizeText(b);
    if (!normA || !normB) return false;
    if (normA === normB) return true;
    if (
      normA.length > 8 &&
      normB.length > 8 &&
      (normA.includes(normB) || normB.includes(normA))
    ) {
      return true;
    }
    const setA = getBigrams(a);
    const setB = getBigrams(b);
    if (setA.size === 0 || setB.size === 0) return false;
    let inter = 0;
    for (const bg of setA) {
      if (setB.has(bg)) inter++;
    }
    return (2 * inter) / (setA.size + setB.size) >= 0.58;
  } else {
    const normA = normalizeText(a);
    const normB = normalizeText(b);
    if (normA === normB) return true;
    const tokA = getEnglishTokens(a);
    const tokB = getEnglishTokens(b);
    if (tokA.size < 2 || tokB.size < 2) return false;
    let inter = 0;
    for (const t of tokA) {
      if (tokB.has(t)) inter++;
    }
    const jaccard = inter / (tokA.size + tokB.size - inter);
    return jaccard >= 0.45 && inter >= 2;
  }
}

export const BLOCKED_PRC_SOURCES =
  /大公文匯|香港商報|香港商报|文匯報|大公報|新華|人民網|環球網|央視|澎湃|觀察者|中評社|香港01|東方財富|新浪|搜狐|網易|騰訊|鷹眼觀察|財聯社|證券時報|每日經濟新聞|第一財經|界面新聞|智通財經|格隆匯/i;

export const HK_OUTLET_SOURCES =
  /經濟通|etnet|信報|星島|明報/i;

export const PRC_ONLY_TERMS =
  /海上風電|中廣核|三峽集團|國家電投|華能|大唐|華電|國家能源集團|龍源電力|明陽智能|金風科技|遠景能源|東方電氣|運達股份|上海電氣|十四五|十五五|深圳|廣東|江蘇|陽江|揭陽|海南|遼寧|廣西|寧波|鹽城|如東|珠海|汕頭|湛江|青島|大連|渤海|東海風電/i;

export const TW_STRONG_ENTITIES =
  /海龍|\bHai\s+Long\b|渢妙|\bFengmiao\b|海洋風電|\bFormosa\s*[1-4]\b|海能|允能|\bYunneng\b|彰芳|西島|大彰化|Greater\s+Changhua|Changhua\s+offshore|(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|\bZhong\s*Neng\b|台電二期|海盛|又德|北能|海鼎|能源署|產發署|經濟部|航港局|海保署|漁業署|環境部|標檢局|憑證中心|\bT-REC\b|台電|\bTaipower\b|區塊開發|Round\s*3\.[1-4]|R3\.[1-4]|區塊\s*3-[1-4]|國產化|躉購|融保|世紀鋼|世紀風電|世紀能源|Century\s+Wind|Century\s+Energy|台船|\bCSBC\b|森崴|\bShinfox\b|永冠|Yeong\s+Guan|東方風能|Dong\s+Fang|Orient\s+Wind\s+Power|Orient\s+Adventurer|嘉時航運|MP\s+Wind\s+Archer|上緯|\bSwancor\b|興達海基|天力|金豐|東元|中興電|士林電機|華新麗華|北陸能源|\bNorthland\b|哥本哈根基礎建設|萊茵再生能源|萊茵集團|台積電|\bTSMC\b|華城|亞力電機|大亞|華新|兆豐|中鋼|星能|歐商|歐洲商會|\bECCT\b|賴建信|\bPOXA\b|EnergyOMNI|綠電轉供|綠電交易|企業購電/i;

export const TW_PLACE_ENTITIES =
  /台中港|台北港|興達港|高雄港|安平港|馬公港|彰化|苗栗|雲林|澎湖|嘉義|大南科/i;

export const TW_GEO = /台灣|臺灣|\bTaiwan\b|中華民國/i;

export const TW_PUBLISHER =
  /^(?:中央社|中央通訊社|CNA|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|Reccessary|報導者|報導者 The Reporter|公視新聞網|公視新聞網 PTS|公視|太報|民報|TNL|The News Lens|關鍵評論網|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|TaiwanPlus News|Taiwan Business Topics|CommonWealth|CommonWealth Magazine|天下雜誌|上下游|News&Market|上下游 News & Market|EnergyOMNI|EnergyOMNI 全能源|POXA|POXA Energy|T-REC|T-REC 憑證中心|經濟部能源署|風力發電單一服務窗口|交通部航港局|優分析|UAnalyze|EnergyTrend|環境資訊中心|今周刊|數位時代|風傳媒|鏡週刊|鏡新聞|三立新聞網|三立|SETN|ETtoday|ETtoday 財經|ETtoday新聞雲|TVBS|TVBS新聞網|民視|民視新聞|民視新聞網|鉅亨網|Anue|Anue鉅亨|財訊|遠見|遠見雜誌|經理人|經理人月刊|Inside|Inside 硬塞的網路趨勢觀點|DIGITIMES|中時新聞網|UDN|UDN 聯合新聞網|聯合新聞網|NOWnews|NOWnews 今日新聞|人間福報|商傳媒|壹蘋|壹蘋新聞網|MoneyDJ|MoneyDJ理財網|中國時報|中時|旺得富|Rti|中央廣播電臺|BigGo|聚財網|CMoney|WindTAIWAN|蕃新聞|Yam News|yam|Yahoo 奇摩股市|Yahoo!奇摩股市|Yahoo奇摩股市|Yahoo!奇摩新聞|Yahoo奇摩新聞)$/i;

const TW_OFFICIAL_DEDICATED_PUBLISHER =
  /^(?:經濟部能源署|風力發電單一服務窗口|交通部航港局|T-REC 憑證中心|POXA Energy)$/i;

export const FOREIGN_GEO =
  /中國|大陸|廣東|江蘇|浙江|福建|山東|陽江|揭陽|深圳|海南|遼寧|廣西|香港|澳門|美國|紐澤西|川普|新英格蘭|麻州|紐約|英國|蘇格蘭|愛爾蘭|北海|波蘭|波羅的海|德國|荷蘭|丹麥|法國|挪威|比利時|歐洲|歐盟|日本|韓國|南韓|越南|菲律賓|澳洲|印度|紐西蘭|United\s+States|New\s+Jersey|New\s+England|Massachusetts|New\s+York|Trump|Britain|North\s+Sea|Europe|Germany|Denmark|Ireland|Poland|Baltic|Norway|Belgium|Netherlands|France|South\s+Korea|Australia|Philippines|Japan|Korea|Vietnam|China|Guangdong|Scotland/i;

export interface RegionalScoringOptions {
  strongGatePassed?: boolean;
  publisherRegion?: 'taiwan' | 'japan' | 'korea' | 'global' | 'mixed';
}

export function scoreTaiwanRelevance(
  article: {
    title: string;
    source: string;
    summary: string;
  },
  options: RegionalScoringOptions = {}
): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;
  const strongGatePassed = options.strongGatePassed ?? WIND_STRONG.test(coreText);

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !TW_GEO.test(coreText) &&
    !TW_STRONG_ENTITIES.test(coreText) &&
    !(strongGatePassed && TW_PLACE_ENTITIES.test(coreText))
  ) {
    return -99;
  }

  let score = 0;
  if (HK_OUTLET_SOURCES.test(article.source)) {
    score -= 2;
  }

  if (
    TW_STRONG_ENTITIES.test(coreText) ||
    (strongGatePassed && TW_PLACE_ENTITIES.test(coreText))
  ) {
    score += 3;
  }
  if (TW_GEO.test(coreText)) score += 2;

  const isTwPublisher =
    options.publisherRegion === 'taiwan' ||
    ((options.publisherRegion === undefined || options.publisherRegion === 'mixed') &&
      TW_PUBLISHER.test(article.source.trim()));
  if (isTwPublisher) {
    score += TW_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim()) ? 2 : 1;
  }

  const hasTwInTitle =
    TW_STRONG_ENTITIES.test(coreTitle) ||
    (strongGatePassed && TW_PLACE_ENTITIES.test(coreTitle)) ||
    TW_GEO.test(coreTitle);
  if (FOREIGN_GEO.test(coreTitle) && !hasTwInTitle) {
    score -= 4;
  }

  return score;
}

export const JP_STRONG_ENTITIES =
  /経産省|経済産業省|再エネ海域利用法|促進区域|有望区域|東京電力|東電|関西電力|東北電力|九州電力|電源開発|\bTEPCO\b|\bJERA\b|レノバ|\bRenova\b|三菱商事|丸紅|住友商事|\bENEOS\b|グリーンパワーインベストメント|\bMETI\b|\bJ-POWER\b|\bJWPA\b|日本風力発電協会/i;

export const JP_PLACE_ENTITIES =
  /秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|男鹿|潟上|八峰|江島|西海|檜山|松前|遊佐|いすみ|\bAkita\b|\bNoshiro\b|\bYurihonjo\b|\bChoshi\b|\bIshikari\b|\bGoto\b|\bMurakami\b|\bTainai\b|\bSaikai\b|\bOga\b|\bHappo\b/i;

export const JP_GEO =
  /日本|秋田|北海道|長崎|千葉|新潟|青森|山形|福岡|佐賀|茨城|東京|\bJapan\b|\bJapanese\b/i;

export const JP_PUBLISHER =
  /^(?:日本経済新聞|日経|日経電子版|日経xTECH|日経クロステック|日刊工業新聞|Newswitch|ニュースイッチ|NHK|NHK News|NHK NEWS WEB|朝日新聞|朝日新聞デジタル|読売新聞|毎日新聞|産経新聞|産経|時事通信|共同通信|電気新聞|環境ビジネス|環境ビジネスオンライン|Smart Japan|スマートジャパン|SOLAR JOURNAL|MONOist|The Japan Times|Japan Times|Kyodo|Kyodo News|Renewable Energy Institute|JWPA|日本風力発電協会|Yahoo!ニュース|秋田朝日放送|エネルギーフォーラム)$/i;

const JP_OFFICIAL_DEDICATED_PUBLISHER = /^(?:JWPA|日本風力発電協会)$/i;

const FOREIGN_FOR_JP =
  /台湾|臺灣|\bTaiwan\b|中国|大陸|\bChina\b|韓国|南韓|South\s+Korea|\bKorea\b|米国|アメリカ|United\s+States|Trump|英国|イギリス|\bBritain\b|スコットランド|ポーランド|ドイツ|デンマーク|ノルウェー|オランダ|フランス|ベルギー|欧州|North\s+Sea|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bPoland\b|\bVietnam\b|ベトナム|\bAustralia\b|オーストラリア|\bPhilippines\b|フィリピン/i;

export function scoreJapanRelevance(
  article: {
    title: string;
    source: string;
    summary: string;
  },
  options: RegionalScoringOptions = {}
): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;
  const strongGatePassed = options.strongGatePassed ?? WIND_STRONG.test(coreText);

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !JP_GEO.test(coreText) &&
    !JP_STRONG_ENTITIES.test(coreText) &&
    !(strongGatePassed && JP_PLACE_ENTITIES.test(coreText))
  ) {
    return -99;
  }

  let score = 0;
  if (HK_OUTLET_SOURCES.test(article.source)) {
    score -= 2;
  }

  if (
    JP_STRONG_ENTITIES.test(coreText) ||
    (strongGatePassed && JP_PLACE_ENTITIES.test(coreText))
  ) {
    score += 3;
  }
  if (JP_GEO.test(coreText)) score += 2;

  const isJpPublisher =
    options.publisherRegion === 'japan' ||
    ((options.publisherRegion === undefined || options.publisherRegion === 'mixed') &&
      JP_PUBLISHER.test(article.source.trim()));
  if (isJpPublisher) {
    score += JP_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim()) ? 2 : 1;
  }

  const hasJpInTitle =
    JP_STRONG_ENTITIES.test(coreTitle) ||
    (strongGatePassed && JP_PLACE_ENTITIES.test(coreTitle)) ||
    JP_GEO.test(coreTitle);
  if (FOREIGN_FOR_JP.test(coreTitle) && !hasJpInTitle) {
    score -= 4;
  }

  return score;
}

export const KR_STRONG_ENTITIES =
  /반딧불이|귀신고래|해울이|두산에너빌리티|한전|한국전력|한화오션|SK에코플랜트|SK이터닉스|씨에스윈드|세아윈드|에퀴노르|산업통상자원부|산업부|해상풍력\s*특별법|\bBandibuli\b|\bFirefly\b|\bHaewuli\b|\bKEPCO\b|\bDoosan\b|Hanwha\s+Ocean|CS\s+Wind|SeAH\s+Wind|\bMOTIE\b|Korea\s+Wind/i;

export const KR_PLACE_ENTITIES =
  /신안|안마|울산|전남|태안|보령|영광|완도|여수|군산|인천|고창|부안|\bSinan\b|\bShinan\b|\bAnma\b|\bJeonnam\b|\bUlsan\b|\bBoryeong\b|\bHaeundae\b/i;

export const KR_GEO =
  /한국|대한민국|국내|\bKorea\b|South\s+Korea|\bKorean\b/i;

export const KR_PUBLISHER =
  /^(?:Korea Wind Intelligence|Korea Herald|The Korea Herald|Korea Times|The Korea Times|Business Korea|BusinessKorea|Yonhap|Yonhap News Agency|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|조선일보|중앙일보|동아일보|전자신문|전기신문|Electric Times|투데이에너지|Today Energy|이투뉴스|E2 News|에너지신문|Energy News|에너지경제신문|에너지데일리|비즈니스포스트|뉴시스|뉴스토마토|쿠키뉴스)$/i;

const KR_OFFICIAL_DEDICATED_PUBLISHER = /^(?:Korea Wind Intelligence)$/i;

const FOREIGN_FOR_KR =
  /대만|台灣|臺灣|\bTaiwan\b|일본|日本|\bJapan\b|중국|中國|大陸|\bChina\b|미국|美國|United\s+States|Trump|영국|英國|\bBritain\b|폴란드|독일|덴마크|노르웨이|네덜란드|프랑스|유럽|North\s+Sea|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bVietnam\b|베트남|\bAustralia\b|호주|\bPhilippines\b/i;

export function scoreKoreaRelevance(
  article: {
    title: string;
    source: string;
    summary: string;
  },
  options: RegionalScoringOptions = {}
): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;
  if (/Korea Wind Intelligence/i.test(article.source)) return 5;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;
  const strongGatePassed = options.strongGatePassed ?? WIND_STRONG.test(coreText);

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !KR_GEO.test(coreText) &&
    !KR_STRONG_ENTITIES.test(coreText) &&
    !(strongGatePassed && KR_PLACE_ENTITIES.test(coreText))
  ) {
    return -99;
  }

  let score = 0;
  if (HK_OUTLET_SOURCES.test(article.source)) {
    score -= 2;
  }

  if (
    KR_STRONG_ENTITIES.test(coreText) ||
    (strongGatePassed && KR_PLACE_ENTITIES.test(coreText))
  ) {
    score += 3;
  }
  if (KR_GEO.test(coreText)) score += 2;

  const isKrPublisher =
    options.publisherRegion === 'korea' ||
    ((options.publisherRegion === undefined || options.publisherRegion === 'mixed') &&
      KR_PUBLISHER.test(article.source.trim()));
  if (isKrPublisher) {
    score += KR_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim()) ? 2 : 1;
  }

  const hasKrInTitle =
    KR_STRONG_ENTITIES.test(coreTitle) ||
    (strongGatePassed && KR_PLACE_ENTITIES.test(coreTitle)) ||
    KR_GEO.test(coreTitle);
  if (FOREIGN_FOR_KR.test(coreTitle) && !hasKrInTitle) {
    score -= 4;
  }

  return score;
}
