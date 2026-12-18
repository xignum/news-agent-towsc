import type { ArticleFeature, ArticleScope, TopicTag } from './src/types.ts';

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
  if (/news\.google\.com/i.test(feedUrl || '') || /Google\s*(?:News|新聞|ニュース|뉴스)/i.test(s)) {
    return s;
  }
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

export function normalizeSocialPostTitleAndSummary(
  rawTitle: string,
  rawSummary: string,
  source: string
): { title: string; summary: string } {
  if (!/^(?:LinkedIn|Facebook)$/i.test(source.trim())) {
    return { title: rawTitle, summary: rawSummary };
  }

  let body = decodeHtmlEntities(rawTitle)
    .replace(/\s+-\s+(?:LinkedIn|Facebook)\s*$/i, '')
    .replace(/\s*\|\s*(?:LinkedIn|Facebook)\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  const cleanExistingSum = (rawSummary || '').replace(/\s+/g, ' ').trim();
  const isEmptySummary =
    !cleanExistingSum ||
    cleanExistingSum === 'No summary available.' ||
    cleanExistingSum.startsWith(body.slice(0, Math.min(35, body.length))) ||
    body.length > cleanExistingSum.length + 24;

  const nextSummary = isEmptySummary
    ? body.length > 520
      ? `${body.slice(0, 517).trim()}…`
      : body || 'No summary available.'
    : cleanExistingSum;

  // Strip leading decorative emojis/bullets when forming crisp card headline
  const cleanedForHeadline = body.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s•·]+/gu, '').trim() || body;

  // Prefer bracketed editorial headline like 【...】 if present near the beginning
  const bracketMatch = cleanedForHeadline.match(/^.{0,65}?(【[^】]{6,95}】)/);
  let headline: string;
  if (bracketMatch?.[1]) {
    headline = bracketMatch[1];
  } else if (cleanedForHeadline.length <= 125) {
    headline = cleanedForHeadline;
  } else {
    const firstSentence = cleanedForHeadline
      .split(/(?<=[。！？!?])\s*|(?<=\.)\s+(?=[A-Z\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}])|\s+\|\s+/u)
      .map((s) => s.replace(/https?:\/\/\S+/gi, '').trim())
      .find((s) => s.length >= 16 && !/^#/.test(s));

    const base = (firstSentence || cleanedForHeadline).replace(/\s*#\S+/g, '').trim() || cleanedForHeadline;
    if (base.length <= 125) {
      headline = base;
    } else {
      const cut = base.slice(0, 122);
      const lastSpace = cut.lastIndexOf(' ');
      const clipped = lastSpace > 80 ? cut.slice(0, lastSpace) : cut;
      headline = `${clipped.trim()}…`;
    }
  }

  return {
    title: headline || rawTitle,
    summary: nextSummary,
  };
}

export const DEDICATED_WIND_FEED_URL =
  /(?:offshorewind\.biz|koreawindintel\.com|windtaiwan\.com|ea01\.moeaea\.gov\.tw|windpowermonthly\.com|WindpowerEngineering|cleantechnica\.com\/category\/clean-power\/wind-energy|gwec\.net|evwind\.es|windpowernl\.com|windeurope\.org|insideclimatenews\.org\/tags\/offshore-wind|ocean-energyresources\.com)/i;

export const WIND_STRONG =
  /離岸風|離岸風場|離岸風電|離岸風機|離岸風能|离岸风电|离岸风场|离岸风力|海上风电|海上风场|海上风力|漂浮式风电|深远海风电|风电机组|风电|風電場|風電|风电场|風力發電|风力发电|浮動式風|浮式風|浮式风电|水下基礎|風機葉片|區塊開發|沃旭|風睿|渢妙|大彰化|彰芳|西島|台電二期|又德離岸|又德風場|\bYoude\b|海峽風場|海峽離岸|海峽[一二12]號|\bHai\s*Xia\b|竹風風場|竹風離岸|竹風電力|\bChu[\s-]*Feng\b|玉山風場|玉山離岸|\bYushan\s+(?:offshore|wind)\b|大肚風場|大肚離岸|大肚一號|\bDadu\s+(?:offshore|wind|No\.?\s*1|1)\b|蔚藍海彰化|蔚藍海風電|蔚藍海風場|蔚藍海離岸|海廣離岸|海廣風場|海碩離岸|海碩風場|環洋離岸|環洋風場|雲林離岸|雲林風場|\bYunlin\s+offshore\b|TOWIA|台灣離岸風電產業協會|台亞風能|\bTaiya\b|富崴能源|天豐新能源|達德能源|東方風能|台船環海|興達海基|世紀風電|世紀能源|台灣風電|明阳智能|明陽智能|金风科技|金風科技|电气风电|電氣風電|运达股份|運達股份|三一重能|中国风电|中国可再生能源学会风能专业委员会|葉片斷裂|葉片脫落|葉片回收|回收葉片|IEC\s+Class\s+T|(?:IEC\s+)?Class\s+T.{0,24}(?:wind|turbine|offshore|風機|風電|洋上)|(?:wind|turbine|offshore|風機|風電|洋上).{0,24}Class\s+T|T級認證|(?:耐颱|抗颱).{0,12}(?:風機|風電|離岸)|(?:風機|風電|離岸).{0,12}(?:耐颱|抗颱)|typhoon-?class.{0,16}(?:wind|turbine)|順槳.{0,12}(?:風機|葉片)|(?:風機|葉片).{0,12}順槳|洋上風力|洋上風車|着床式洋上|浮体式洋上|風力発電|再エネ海域利用法|海域利用法改正|\bFLOWRA\b|浮体式洋上風力技術研究組合|해상풍력|부유식\s*(?:해상)?풍력|풍력발전|풍력단지|풍력터빈|해상풍력\s*특별법|해상풍력발전추진단|전남해상풍력|Jeonnam\s+Offshore\s+Wind|낙월\s*해상풍력|\bNakwol\s+offshore\b|추자\s*해상풍력|\bChuja\s+offshore\b|offshore[\s-]+wind|floating[\s-]+(?:offshore[\s-]+)?wind|\bOWFs?\b|wind[\s-]+farms?|wind[\s-]+turbines?|wind[\s-]+power|wind[\s-]+energy|monopiles?|jacket\s+foundations?|transition\s+piece|轉接段|suction\s+(?:bucket|caisson)|scour\s+protection|export\s+cables?|inter-?array\s+cables?|\bWTIVs?\b|\bnacelles?\b|array\s+cables?|\bHVDC\b|\bAR[6-8]\b|Allocation\s+Round\s*[6-8]|IJmuiden\s+Ver|Nederwiek|Sørlige\s+Nordsjø|Utsira\s+Nord|New\s+York\s+Bight|Gulf\s+of\s+Maine|Wind\s+Energy\s+Area|offshore\s+substations?|crew\s+transfer\s+vessels?|service\s+operation\s+vessels?|cable[- ]?lay(?:ing)?\s+vessels?|Cadeler|Seaway\s*7|BlueFloat|Principle\s+Power|BW\s+Ideol|Hexicon|Changhua\s+offshore|Greater\s+Changhua|He\s+Dreiht|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|\bGippsland\b|Star\s+of\s+the\s+South|\bGEA-?5\b|Siemens\s+Gamesa|\bVestas\b|GE\s+Vernova|\bGoldwind\b|\bOrsted\b|\bØrsted\b|\bSynera\b|CS\s+Wind|씨에스윈드|SeAH\s+Wind|세아윈드|\bFengmiao(?:\s*[23])?\b|\bZhong\s*Neng\b|\bFormosa\s*[1-6]\b|\bNordlicht\b|\bBandibuli\b|blade\s+failure|blade\s+recycl(?:ing|able)|RecyclableBlade|\bEzCiclo\b/i;

export const AMBIGUOUS_WIND_TERMS =
  /(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|天力|金豐|永冠|世紀鋼|森崴|台船|上緯|海龍|允能|海盛|又德|海鼎|竹風|蔚藍海|海廣|海碩|環洋|北能|海能|雲林|北陸能源|韋能|Vena\s+Energy|法電再生能源|EDF\s+Power\s+Solutions|台灣智慧電能|台智電|\bTSEE\b|道達爾|TotalEnergies|捷熱|科理歐|\bSRE\b|國泰人壽|\bCathay\s+Life\b|國家融資保證(?:機制|中心)?|小額綠電|餘電收購|迴避成本|海纜|海底電纜|佈纜|布纜|海事工程|綠電交易|企業購電|購售電|綠電轉供|綠電分售|綠電採購|再生能源憑證|\bT-REC\b|容量分配結果|(?:離岸風|風電|能源|2039).{0,8}遠景(?!能源)|路徑圖|2039|遠景能源|远景能源|東方電氣|东方电气|中廣核|中广核|三峽集團|三峡集团|三峽能源|三峡能源|國家電投|国家电投|華能|华能|大唐|華電|华电|國家能源集團|国家能源集团|龍源電力|龙源电力|中国能建|中国电建|中国海油|中国交建|中船海装|海装风电|上海电气|上海電氣|海缆|海底电缆|海工装备|阳江|广东|江苏|盐城|如东|福建|浙江|宁波|山东|海南|辽宁|广西|湛江|揭阳|汕头|珠海|青岛|大连|渤海|东海风电|平价上网|竞配|国补|深远海|Three\s+Gorges|\bCGN\b|\bSPIC\b|\bHuaneng\b|\bLongyuan\b|Shanghai\s+Electric|Dongfang\s+Electric|Sany\s+Renewable|\bWindey\b|\bCSSC\b|\bCNOOC\b|\bCWEA\b|關鍵礦物|稀土|重稀土|釹鐵硼|永磁|永久磁鐵|磁性材料|出口管制|反傾銷|反補貼|關稅|301條款|232條款|厚鋼板|受關注外國實體|重要鉱物|レアアース|永久磁石|ネオジム磁石|輸出規制|핵심광물|희토류|영구자석|수출통제|관세|critical\s+minerals?|rare\s+earths?|\bNdFeB\b|neodymium|dysprosium|permanent\s+magnets?|direct-?drive\s+magnets?|\bFEOC\b|foreign\s+entity\s+of\s+concern|anti-?dumping|countervailing|\btariffs?\b|export\s+controls?|Section\s+232|Section\s+301|Critical\s+Raw\s+Materials\s+Act|\bCRMA\b|heavy-?plate\s+steel|\bGWO\b|Global\s+Wind\s+Organi[sz]ation|\bTIWTC\b|台灣風能訓練|風訓中心|高科大|\bNKUST\b|\bOPITO\b|\bIMCA\b|sea\s+survival|working\s+at\s+heights|seafarer|cabotage|maritime\s+labor|technician\s+shortage|talent\s+pipeline|Tier-?1\s+supplier|port\s+marshalling|local\s+content\s+requirement|(?:wind|offshore|local).{0,12}\bLCR\b|海事人員|本國籍船員|外籍船員|船員荒|人才培育|人材育成|船員不足|サプライチェーン強靱化|전문인력|해사인력|현지화|秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|いすみ|響灘|Hibikinada|レノバ|セントラル方式|再公募|評価方式|価格点|長期脱炭素電源オークション|GI基金|グリーンイノベーション基金|\bJOGMEC\b|\bNEDO\b|\bEEZ\b|排他的経済水域|排他經濟海域|商船三井|日本郵船|五洋建設|Penta-Ocean|清水建設|グリーンパワーインベストメント|\bGPI\b|신안|안마|울산|추자|\bChuja\b|제주|\bJeju\b|낙월|\bNakwol\b|해송|\bHaesong\b|태안|보령|영광|완도|여수|군산|인천|고창|부안|반딧불이|귀신고래|해울이|기후에너지환경부|\bMCEE\b|공공주도|집적화단지|계획입지|중기계획|25년|두산에너빌리티|한화오션|에퀴노르|오스테드|코리오|토탈에너지스|베나에너지|SK오션플랜트|SK\s*Oceanplant|GS엔텍|GS\s*Entec|LS전선|LS\s*Cable|LS마린솔루션|LS\s*Marine\s+Solution|현대건설|현대스틸산업|\bCTV\b|\bSOV\b|\bCSOV\b|\bsubstations?\b|\bRWE\b|\bJERA\b|\bRenova\b|\bTEPCO\b|\bMarubeni\b|\bDoosan\b|\bEquinor\b|\bIberdrola\b|\bVattenfall\b|\bNorthland\b|\bCorio\b|\bSkyborn\b|\bBOEM\b|Crown\s+Estate|\bCPPA\b|\bHai\s+Long\b|\bYunneng\b|Jan\s+De\s+Nul|Boskalis|Van\s+Oord|Subsea\s*7|DeepOcean|\bBCFR\b|\bVard\b|Westcon|jack-?up|自升式|cable\s+burial|trencher|walk-to-work|\bW2W\b|\bMingyang\b|\bMing\s+Yang\b|明陽|明阳|\bNZIA\b|re-?auction|special\s+act|roadmap|scoring/i;

export const WIND_CONTEXT =
  /離岸風|離岸|离岸|海上风电|海上风|漂浮式|深远海|風電|风电|风场|风电机组|(?<![排抽送吹通冷暖電电])风机|風力發電|风力发电|風力発電|浮動式風|浮式風|(?<![排抽送吹通冷暖電])風機|\bwind\b|wind[\s-]*(?:farm|power|energy|turbine)|해상풍력|부유식\s*풍력|풍력|양상|洋上風力|洋上風車|turbines?/i;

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
  /離岸風|离岸风|海上风|風電|风电|風力發電|风力发电|風力発電|洋上風力|洋上風車|해상풍력|풍력발전|풍력단지|해상풍력발전추진단|浮動式風|浮式風|漂浮式风|浮式风|风电机组|明阳智能|明陽智能|金风科技|金風科技|电气风电|電氣風電|三一重能|运达股份|運達股份|區塊開發|沃旭|風睿|渢妙|大彰化|彰芳|西島|台電二期|又德離岸|又德風場|\bYoude\b|海峽風場|海峽離岸|海峽[一二12]號|\bHai\s*Xia\b|竹風風場|竹風離岸|竹風電力|\bChu[\s-]*Feng\b|玉山風場|玉山離岸|大肚風場|大肚離岸|大肚一號|蔚藍海彰化|蔚藍海風電|海廣離岸|海廣風場|海碩離岸|海碩風場|環洋離岸|環洋風場|雲林離岸|雲林風場|\bYunlin\s+offshore\b|TOWIA|台灣離岸風電產業協會|台亞風能|世紀風電|東方風能|台船環海|IEC\s+Class\s+T|(?:IEC\s+)?Class\s+T.{0,24}(?:wind|turbine|offshore|風機|風電|洋上)|T級認證|(?:耐颱|抗颱).{0,12}(?:風機|風電|離岸)|typhoon-?class.{0,16}(?:wind|turbine)|順槳.{0,12}(?:風機|葉片)|再エネ海域利用法|海域利用法改正|\bFLOWRA\b|浮体式洋上風力技術研究組合|해상풍력\s*특별법|offshore[\s-]+wind|floating[\s-]+(?:offshore[\s-]+)?wind|wind[\s-]+farm|wind[\s-]+turbine|\bOWFs?\b|\bAR[6-8]\b|Allocation\s+Round\s*[6-8]|He\s+Dreiht|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|\bGippsland\b|Star\s+of\s+the\s+South|\bGEA-?5\b|Changhua\s+offshore|Greater\s+Changhua|Siemens\s+Gamesa|\bVestas\b|GE\s+Vernova|\bGoldwind\b|\bOrsted\b|\bØrsted\b|\bSynera\b|\bFengmiao(?:\s*[23])?\b|\bFormosa\s*[1-6]\b|\bNordlicht\b|\bBandibuli\b|blade\s+failure|blade\s+recycl(?:ing|able)|RecyclableBlade|\bEzCiclo\b/i;

const SOLAR_OPTICAL_SAFE_REGEX_SRC =
  '(?:太陽光電|光電案場|光電廠|光電場|屋頂型光電|地面型光電|水面型光電|農電共生|建築物設置光電|光電資產(?:出售|併購)?|漁電共生|(?<!友達|群創|瑞儀|大立|玉晶|佳世達|中華|明基|億光|晶電|隆達)光電(?!展|面板|股|族群|元件|半導體|雷射|通訊|感測|二極體|材料))';

const GEOTHERMAL_SITE_SAFE_REGEX_SRC =
  '(?:(?:土場|仁澤|冬山|圓山|大屯山).{0,16}(?:地熱|電廠|井|鑽探|發電|MW|℃|園區)|(?:地熱|鑽探).{0,16}(?:土場|仁澤|冬山|圓山|大屯山)|(?:中油|\\bCPC\\b).{0,16}(?:地熱|土場|仁澤|員山|深層|地熱井|綠能)|\\b(?:Tuchang|Yuanshan|Dongshan)\\b.{0,16}(?:geothermal|well|plant|power)|geothermal.{0,16}\\b(?:Tuchang|Yuanshan|Dongshan)\\b)';

export const NON_WIND_ENERGY_KEYWORDS = new RegExp(
  `太陽能|${SOLAR_OPTICAL_SAFE_REGEX_SRC}|浮式光電|海上光電|農電|農地.{0,10}(?:光電|太陽能|種電|變更|禁建)|(?:光電|太陽能).{0,10}(?:農地|禁建區)|一地兩用|(?:光電|太陽能|案場|模組|老舊|設備).{0,6}汰換|汰換再發電|再發電|鈣鈦礦|\\bperovskite\\b|agrivoltaics|utility-?scale\\s+solar|floating\\s+solar|ground-?mounted|rooftop\\s+mandate|no-?build\\s+zone|31\\.2\\s*GW|(?:太陽能|光電|水面型|solar|floating\\s+solar).{0,14}660\\s*MW|水力發電|小水力|抽蓄|地熱|深層地熱|增強型地熱|\\bEGS\\b|地熱井|豐宇綠能|公有地標租.{0,12}(?:地熱|綠能|光電)|${GEOTHERMAL_SITE_SAFE_REGEX_SRC}|geothermal\\s+well|\\bbinary\\s+(?:cycle|geothermal|power|plant)\\b|雙迴圈|海洋能|波浪發電|波浪能|海流發電|\\bEco\\s+Wave\\b|ocean\\s+energy|wave\\s+power|生質能|混燒生質能|biomass\\s+co-?firing|氫能|氨能|混氫|混氨|綠氫氨|藍氫|blue\\s+hydrogen|氫氨混燒|hydrogen\\s+co-?firing|綠氨|green\\s+ammonia|e-?methanol|green\\s+methanol|再生甲醇|綠甲醇|power-to-X|\\bPtX\\b|offshore\\s+hydrogen|氫能專區|電解製氫|\\bCCUS\\b|\\bCCS\\b(?!\\s*(?:style|sheet|grid|flexbox|html))|碳捕捉|碳捕獲|碳封存|碳再利用|carbon\\s+capture|carbon\\s+storage|CCS回収|탄소포집|水素基本戦略|アンモニア混焼|청정수소|\\bCHPS\\b|암모니아\\s*혼소|核電|核能|核管法|延役條例|核四|核三|核二|太陽光発電|メガソーラー|ペロブスカイト|バイオマス|原発|原子力|태양광|수력|양수|지열|바이오매스|그린수소|블루수소|수소\\s*발전|원전|원자력|solar|photovoltaic|\\bsolar\\s+pv\\b|\\bpv\\s+(?:plant|farm|module|capacity|power|project|panel)\\b|hydropower|hydroelectric|pumped\\s+hydro|geothermal|biomass|biogas|nuclear\\s+(?:power|plant|reactor|energy)|green\\s+hydrogen`,
  'i'
);

export const FISHERIES_DISPUTE_TERMS =
  /漁業補償|漁業補償基準|共存共榮經費|漁業聯絡人|漁會(?:協商|抗議|反彈)?|漁民(?:抗議|陳情|補償)|漁權(?:爭議|補償)|漁業署協調|漁獲損失|拖網|農業部.{0,12}(?:漁業|風電|補償)|fisheries\s+compensation|fishermen(?:'s)?\s+(?:protest|dispute|compensation)|fishing\s+(?:rights|dispute)/i;

export const CABLE_SECURITY_TERMS =
  /海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|埋設深度|走錨|權宜輪|灰色地帶|海巡署|關鍵基礎設施防護|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)|gray[- ]zone/i;

export const CURTAILMENT_TERMS =
  /棄風|限電|降載|降頻|電網壅塞|curtailment|grid\s+congestion/i;

export const SAFETY_INCIDENT_TERMS =
  /葉片斷裂|葉片脫落|葉片破損|叶片断裂|叶片脱落|叶片破损|火災|火灾|失火|火警|工安(?:事故|意外)?|職災|职灾|職業災害|停機|停机|檢修停機|(?:事故|工安|海保署|職災|違規|原因|停機|停机|噪音|異常).{0,8}(?:調查|调查)|(?:調查|调查).{0,8}(?:事故|原因|違規|結果)|人員落海|船舶碰撞|觸礁|傾覆|倾覆|漏油|\bblade\s+failure\b|\bblade\s+(?:crack|damage|detachment|collapse|debris)\b|\bfire\b|root\s+cause|exclusion\s+zone|suspension\s+order|serious\s+defect|\brobotics?\b|\bdigital\s+twin\b|\bfatality\b|\bfatalities\b|\binjur(?:y|ies)\b|safety\s+(?:standdown|incident|review|suspension)|turbine\s+(?:collapse|fire|failure)/i;

export const SECURITY_LEGAL_TRADE_TERMS =
  /資安|资安|網路安全|网络安全|中資|中资|紅色供應鏈|\bWTO\b|世界貿易組織|世界贸易组织|仲裁|國際仲裁|国际仲裁|訴訟|诉讼|興訟|控告|禁制令|假處分|國安審查|國家安全審查|国家安全审查|海纜安全|海缆安全|海纜斷裂|海纜保護|海缆保护|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|權宜輪|灰色地帶|海巡署|關鍵基礎設施防護|關鍵礦物|关键矿物|稀土|重稀土|釹鐵硼|永磁|永久磁鐵|磁性材料|出口管制|反傾銷|反倾销|反補貼|反补贴|關稅|关税|301條款|232條款|受關注外國實體|重要鉱物|レアアース|永久磁石|ネオジム磁石|輸出規制|핵심광물|희토류|영구자석|수출통제|관세|critical\s+minerals?|rare\s+earths?|\bNdFeB\b|neodymium|dysprosium|permanent\s+magnets?|direct-?drive\s+magnets?|\bFEOC\b|foreign\s+entity\s+of\s+concern|anti-?dumping|countervailing|\btariffs?\b|export\s+controls?|Section\s+232|Section\s+301|Critical\s+Raw\s+Materials\s+Act|\bCRMA\b|cyber\s*security(?:\s+act)?|\bNZIA\b|Net-Zero\s+Industry\s+Act|remote\s+access|injunction|stop-?work\s+order|lawsuit|litigation|arbitration|\bradar\b|national\s+security(?:\s+review)?|trade\s+(?:dispute|complaint|countermeasure)|countermeasures|local\s+content\s+(?:dispute|ruling|panel)|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)|gray[- ]zone/i;

export const DECOMMISSIONING_CIRCULARITY_TERMS =
  /葉片回收|回收葉片|叶片回收|回收叶片|碳纖維(?:回收)?|碳纤维(?:回收)?|微波熱裂解|熱裂解|热裂解|可回收樹脂|可回收树脂|\bEzCiclo\b|循環經濟|循环经济|除役|退役|拆解|退場拆除|以大代小|blade\s+recycl(?:ing|able)|recyclable\s+blade|\bRecyclableBlade\b|end[- ]of[- ]life|circularity|circular\s+economy|pyrolysis|decommission(?:ing|ed)?|(?:wind|offshore|blade|turbine).{0,14}repowering|repowering.{0,14}(?:wind|offshore|blade|turbine)/i;

export const ENVIRONMENT_ECOLOGY_TERMS =
  /白海豚|中華白海豚|中华白海豚|鯨豚|鲸豚|海豚|(?:鯨豚|海豚|白海豚|大型鯨).{0,10}擱淺|擱淺.{0,10}(?:鯨豚|海豚)|水下噪音|水下噪声|打樁(?:噪音|監測)?|鯨豚觀察員|(?:鯨豚|生態|海保署|打樁|噪音).{0,10}觀察員|觀察員.{0,10}(?:造假|報告|鯨豚|海保)|海保署|海洋保育署|海洋發展基金|累積影響評估|海洋空間規劃|海洋空间规划|生物多樣性|鸟类|鳥類|候鳥|候鸟|棲地|生態(?:衝擊|調查|保育)|海洋生态|环境影响|環境保護|humpback\s+dolphin|cetacean|marine\s+mammal(?:\s+observer)?|pile\s+driving\s+noise|underwater\s+noise|cumulative\s+impact|marine\s+spatial\s+planning|bycatch|stranding|seabird|avian|biodiversity|ecology|ecological/i;

export const POWER_MARKET_GRID_TERMS =
  /電價|电价|電費|電價調整|電價審議|電價費率|調漲電價|凍漲|台電虧損|台電財務|備轉容量|尖峰負載|用電量|用電大戶|用電需求|用電需求成長|用電成長|用电增长|科學園區用電|直供|電力供需|电力供需|電力調度|需量反應|虛擬電廠|\bVPP\b|微電網|microgrid|強韌電網|電網強韌|光儲合一|表後儲能|表前儲能|儲能|储能|新型储能|E-dReg|\bdReg\b|\bsReg\b|\bBESS\b|調頻備轉|即時備轉|補充備轉|特高壓|特高压|柔直|柔性直流|南電北送|中電北送|電網壅塞|电网消纳|新能源消纳|負電價|構網型儲能|构网型储能|grid-?forming|synchronous\s+condenser|\bstatcom\b|offshore\s+converter|海上換流站|interconnection\s+queue|grid\s+queue|long-duration\s+energy\s+storage|\bLDES\b|flow\s+battery|液流電池|sodium-?ion|時間電價|躉購費率|\bFIT\b|迴避成本|電力週報|電力交易市場|电力市场|电力现货|电力交易|綠電|绿电|綠證|绿证|绿色电力证书|輔助服務|電力市場|日前市場|備用容量|\bAIDC\b|算力中心|資料中心.{0,8}用電|数据中心.{0,8}用电|半導體.{0,8}用電|AI.{0,8}用電|power\s+siege|fab\s+power|power\s+imports?|electricity\s+imports?|low-?carbon\s+(?:power\s+)?imports?|cross-?border\s+(?:power|electricity|grid|interconnector)|Sun\s+Cable|ASEAN\s+Power\s+Grid|電力進口|跨境輸電|海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|\bOCCTO\b|電力広域的運営推進機関|系統増強|連系線|出力制御|再エネ賦課金|電気料金|ワット・ビット連携|전력수급기본계획|전기본|계통연계|계통포화|출력제어|전력거래소|\bKPX\b|전기요금|electricity\s+(?:price|tariff|rate|demand|supply|market)|power\s+(?:tariff|rate|demand|shortage|deficit|market)|reserve\s+margin|peak\s+load|demand\s+response|virtual\s+power\s+plant|data\s+center\s+(?:power|demand)|feed-in\s+tariff|negative\s+pricing|capacity\s+market|\bLCOE\b|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)/i;

export const ENERGY_MIX_POLICY_TERMS = new RegExp(
  `非核家園|核電重啟|重啟核電|核能延役|核電延役|核管法|延役條例|核安會|核三|核二|核四|核一|馬鞍山|國聖|核能(?!武器|武力|潛艦|飛彈)|核電|核电|核融合|小型模組化反應爐|\\bSMR\\b|協和電廠|四接|無煤|煤轉氣|煤电转型|天然氣發電|碳費|碳稅|碳權|碳交所|Carbon\\s+Exchange|碳市場|碳市场|全国碳市场|碳排放权|CCER|双碳|碳达峰|碳中和|碳邊境|碳边境|\\bCBAM\\b|\\b(?:TW|EU|UK|K|GX)-?ETS\\b|\\bQCPS\\b|GXリーグ|GX推進法|GX経済移行債|排出量取引|カーボンプライシング|배출권거래제|탄소국경조정제도|總量管制與排放交易|自主減量計畫|優惠費率|高碳洩漏風險|碳洩漏|碳費折減|自願減量|碳抵換|碳定價|carbon\\s+leakage|emissions\\s+trading|free\\s+allowance|internal\\s+carbon\\s+price|(?:CBAM|carbon).{0,16}Article\\s+9|Article\\s+9.{0,16}(?:CBAM|carbon)|\\bCCUS\\b|\\bCCS\\b(?!\\s*(?:style|sheet|grid|flexbox|html))|碳捕捉|碳捕獲|碳捕集|碳封存|碳再利用|carbon\\s+capture|carbon\\s+storage|CCS回収|탄소포집|藍氫|blue\\s+hydrogen|綠氫氨|混氨|e-?methanol|green\\s+methanol|再生甲醇|綠甲醇|绿色甲醇|power-to-X|\\bPtX\\b|offshore\\s+hydrogen|氫能專區|電解製氫|水素基本戦略|アンモニア混焼|청정수소|\\bCHPS\\b|암모니아\\s*혼소|24\\/7\\s*CFE|hourly\\s+matching|Scope\\s*2|\\bSBTi\\b|淨零排放|能源配比|能源結構|能源结构|可再生能源|新能源|(?:532|五三二)(?:配比|能源|政策|目標)|(?:能源|發電|配比|電力).{0,8}532|電力排碳係數|再生能源發展條例|地熱發電|地熱能|地熱|深層地熱|增強型地熱|\\bEGS\\b|地熱井|清水地熱|中油地熱|豐宇綠能|公有地標租.{0,12}(?:地熱|綠能|光電)|${GEOTHERMAL_SITE_SAFE_REGEX_SRC}|geothermal\\s+well|\\bbinary\\s+(?:cycle|geothermal|power|plant)\\b|雙迴圈|海洋能|波浪發電|波浪能|海流發電|\\bEco\\s+Wave\\b|ocean\\s+energy|wave\\s+power|混燒生質能|biomass\\s+co-?firing|氫能|綠氫|绿氢|氫氣發電|混氫|氫氨混燒|hydrogen\\s+co-?firing|綠氨|绿氨|電解槽|electrolyzer|生質能|太陽光電|太陽能|光伏|太阳能|${SOLAR_OPTICAL_SAFE_REGEX_SRC}|農地.{0,10}(?:光電|太陽能|種電|變更|禁建)|(?:光電|太陽能).{0,10}(?:農地|禁建區)|一地兩用|(?:光電|太陽能|案場|模組|老舊|設備).{0,6}汰換|汰換再發電|再發電|鈣鈦礦|\\bperovskite\\b|agrivoltaics|utility-?scale\\s+solar|floating\\s+solar|ground-?mounted|rooftop\\s+mandate|no-?build\\s+zone|31\\.2\\s*GW|(?:太陽能|光電|水面型|solar|floating\\s+solar).{0,14}660\\s*MW|(?:solar|photovoltaic|光電|太陽能).{0,14}repowering|repowering.{0,14}(?:solar|光電|太陽能)|小水力|抽蓄水力|抽水蓄能|第[67]次エネルギー基本計画|エネルギー基本計画|再エネ主力電源化|nuclear\\s+(?:restart|extension|referendum|power|plant|reactor|energy)|carbon\\s+(?:fee|tax|pricing|credit)|geothermal|green\\s+hydrogen|solar\\s+pv|photovoltaic|energy\\s+mix|net[- ]zero`,
  'i'
);

export const TAIWAN_ENERGY_SYSTEM_KEYWORDS = new RegExp(
  `電價|電價審議|電價費率|調漲電價|台電虧損|台電財務|備轉容量|尖峰負載|用電量|用電大戶|用電需求|用電需求成長|用電成長|科學園區用電|直供|電力供需|電力調度|需量反應|虛擬電廠|\\bVPP\\b|微電網|microgrid|強韌電網|電網強韌|光儲合一|表後儲能|表前儲能|儲能系統|大型儲能|儲能|E-dReg|\\bdReg\\b|\\bsReg\\b|\\bBESS\\b|調頻備轉|即時備轉|補充備轉|特高壓|南電北送|中電北送|電網壅塞|負電價|構網型儲能|grid-?forming|核電|核能(?!武器|武力|潛艦|飛彈)|核管法|延役條例|核三|核二|核四|核一|核安會|非核家園|重啟核電|核電延役|小型模組化反應爐|\\bSMR\\b|協和電廠|四接|無煤|煤轉氣|天然氣發電|碳費|碳權|碳交所|\\bCBAM\\b|\\bTW-?ETS\\b|\\bEU\\s*ETS\\b|\\bUK\\s*CBAM\\b|\\bQCPS\\b|總量管制與排放交易|自主減量計畫|優惠費率|高碳洩漏風險|碳洩漏|碳費折減|自願減量|碳抵換|碳定價|carbon\\s+leakage|emissions\\s+trading|free\\s+allowance|internal\\s+carbon\\s+price|(?:CBAM|carbon).{0,16}Article\\s+9|Article\\s+9.{0,16}(?:CBAM|carbon)|\\bCCUS\\b|\\bCCS\\b(?!\\s*(?:style|sheet|grid|flexbox|html))|碳捕捉|碳捕獲|碳封存|碳再利用|carbon\\s+capture|carbon\\s+storage|藍氫|blue\\s+hydrogen|綠氫氨|混氨|e-?methanol|green\\s+methanol|再生甲醇|綠甲醇|power-to-X|\\bPtX\\b|offshore\\s+hydrogen|氫能專區|電解製氫|24\\/7\\s*CFE|\\bSBTi\\b|(?:532|五三二)(?:配比|能源|政策|目標)|(?:能源|發電|配比|電力).{0,8}532|地熱發電|地熱能|地熱|深層地熱|增強型地熱|\\bEGS\\b|地熱井|清水地熱|中油地熱|豐宇綠能|公有地標租.{0,12}(?:地熱|綠能|光電)|${GEOTHERMAL_SITE_SAFE_REGEX_SRC}|geothermal\\s+well|\\bbinary\\s+(?:cycle|geothermal|power|plant)\\b|雙迴圈|海洋能|波浪發電|波浪能|海流發電|\\bEco\\s+Wave\\b|ocean\\s+energy|wave\\s+power|混燒生質能|綠氫|氫能發電|混氫|氫氨混燒|綠氨|電解槽|太陽光電|${SOLAR_OPTICAL_SAFE_REGEX_SRC}|農地.{0,10}(?:光電|太陽能|種電|變更|禁建)|(?:光電|太陽能).{0,10}(?:農地|禁建區)|一地兩用|(?:光電|太陽能|案場|模組|老舊|設備).{0,6}汰換|汰換再發電|再發電|鈣鈦礦|floating\\s+solar|ground-?mounted|rooftop\\s+mandate|no-?build\\s+zone|31\\.2\\s*GW|(?:太陽能|光電|水面型|solar|floating\\s+solar).{0,14}660\\s*MW|抽蓄水力|小水力|再生能源憑證|\\bT-REC\\b|綠電轉供|綠電交易|小額綠電|\\bAIDC\\b|資料中心.{0,8}用電|半導體.{0,8}用電|AI.{0,8}用電|power\\s+siege|fab\\s+power|電力進口|跨境輸電|power\\s+imports?|electricity\\s+imports?|海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|subsea\\s+cable\\s+(?:sabotage|damage|cut|rupture|security|resilience)|electricity\\s+(?:price|tariff|rate|demand)|power\\s+(?:tariff|rate|shortage|demand)|negative\\s+pricing|capacity\\s+market|\\bLCOE\\b|nuclear\\s+(?:restart|extension|referendum|power|plant)|carbon\\s+(?:fee|tax|pricing)|geothermal|solar\\s+pv|energy\\s+storage|\\bbess\\b`,
  'i'
);

export const TAIWAN_ENERGY_SYSTEM_ENTITIES =
  /台電|\bTaipower\b|經濟部|能源署|海巡署|海保署|核安會|核三廠?|核二廠?|核四|核一廠?|馬鞍山|國聖|電價費率審議會|電價審議會|環境部|碳費審議|工研院|\bITRI\b|金屬中心|\bMIRDC\b|台灣風能訓練|風訓中心|\bTIWTC\b|高科大|\bNKUST\b|台積電|\bTSMC\b|\bT-REC\b|憑證中心|台灣智慧電能|台智電|\bTSEE\b|雲豹能源|J&V\s+Energy|豐宇綠能|(?:中油|\bCPC\b).{0,16}(?:地熱|土場|仁澤|員山|深層|地熱井|綠能)/i;

const OTHER_RENEWABLE_ONLY_KEYWORDS = new RegExp(
  `太陽能|${SOLAR_OPTICAL_SAFE_REGEX_SRC}|農地.{0,10}(?:光電|太陽能|種電|變更|禁建)|(?:光電|太陽能).{0,10}(?:農地|禁建區)|一地兩用|(?:光電|太陽能|案場|模組|老舊|設備).{0,6}汰換|汰換再發電|再發電|鈣鈦礦|\\bperovskite\\b|agrivoltaics|utility-?scale\\s+solar|floating\\s+solar|ground-?mounted|rooftop\\s+mandate|no-?build\\s+zone|31\\.2\\s*GW|(?:太陽能|光電|水面型|solar|floating\\s+solar).{0,14}660\\s*MW|地熱|深層地熱|增強型地熱|\\bEGS\\b|地熱井|清水地熱|中油地熱|豐宇綠能|公有地標租.{0,12}(?:地熱|綠能|光電)|${GEOTHERMAL_SITE_SAFE_REGEX_SRC}|geothermal\\s+well|\\bbinary\\s+(?:cycle|geothermal|power|plant)\\b|雙迴圈|海洋能|波浪發電|波浪能|海流發電|\\bEco\\s+Wave\\b|ocean\\s+energy|wave\\s+power|小水力|水力發電|生質能|混燒生質能|biomass\\s+co-?firing|綠氫|氫能|混氫|氫氨混燒|綠氨|電解槽|太陽光発電|メガソーラー|ペロブスカイト|태양광|지열|solar\\s+pv|photovoltaic|geothermal|hydropower|biomass|green\\s+hydrogen|green\\s+ammonia|electrolyzer`,
  'i'
);

const ENERGY_SYSTEM_ONLY_KEYWORDS =
  /電價|電費|台電虧損|台電財務|備轉容量|用電量|用電大戶|用電需求|用電需求成長|用電成長|科學園區用電|直供|電力供需|需量反應|虛擬電廠|\bVPP\b|微電網|microgrid|強韌電網|電網強韌|光儲合一|表後儲能|表前儲能|儲能|E-dReg|\bdReg\b|\bsReg\b|\bBESS\b|調頻備轉|即時備轉|補充備轉|特高壓|南電北送|中電北送|電網壅塞|負電價|構網型儲能|grid-?forming|核電|核能(?!武器|武力|潛艦|飛彈)|核管法|延役條例|核三|核二|核四|核一|核安會|非核家園|重啟|延役|\bSMR\b|協和電廠|四接|無煤|煤轉氣|天然氣發電|碳費|碳權|碳交所|\bCBAM\b|\b(?:TW|EU|UK|K|GX)-?ETS\b|\bQCPS\b|GXリーグ|GX推進法|GX経済移行債|排出量取引|カーボンプライシング|배출권거래제|탄소국경조정제도|總量管制與排放交易|自主減量計畫|優惠費率|高碳洩漏風險|碳洩漏|碳費折減|自願減量|碳抵換|碳定價|carbon\s+leakage|emissions\s+trading|free\s+allowance|internal\s+carbon\s+price|\bCCUS\b|\bCCS\b(?!\s*(?:style|sheet|grid|flexbox|html))|碳捕捉|碳捕獲|碳封存|碳再利用|carbon\s+capture|carbon\s+storage|CCS回収|탄소포집|藍氫|blue\s+hydrogen|混氨|e-?methanol|green\s+methanol|再生甲醇|綠甲醇|power-to-X|\bPtX\b|水素基本戦略|アンモニア混焼|청정수소|\bCHPS\b|암모니아\s*혼소|(?:532|五三二)(?:配比|能源|政策|目標)|(?:能源|發電|配比|電力).{0,8}532|\bAIDC\b|資料中心.{0,8}用電|半導體.{0,8}用電|AI.{0,8}用電|power\s+siege|fab\s+power|power\s+imports?|electricity\s+imports?|low-?carbon\s+(?:power\s+)?imports?|cross-?border\s+(?:power|electricity|grid|interconnector)|Sun\s+Cable|ASEAN\s+Power\s+Grid|\bDPPA\b|電力進口|跨境輸電|海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|\bOCCTO\b|電力広域的運営推進機関|系統増強|連系線|出力制御|再エネ賦課金|電気料金|ワット・ビット連携|전력수급기본계획|전기본|계통연계|계통포화|출력제어|전력거래소|\bKPX\b|전기요금|electricity\s+(?:price|tariff|rate|demand)|negative\s+pricing|capacity\s+market|\bLCOE\b|nuclear|carbon\s+(?:fee|tax|pricing)|energy\s+storage|\bbess\b|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)/i;

const PROJECT_RISK_EXIT_KEYWORDS =
  /終止行政契約|行政契約終止|解除契約|解約|撤案|撤回(?:申請|開發|環評)|退場|退出(?:台灣|市場|風電)|棄標|履約保證金|沒收保證金|履保|欠繳|違約|裁罰|淨值轉負|下市|終止上市|工程延宕|併網延宕|延宕|工程停擺|停工|仲裁|求償|減記|資產減損|法電再生能源|EDF\s+Power\s+Solutions|工程會.{0,12}(?:爭議|調解|仲裁|求償|履約)|爭議調解|停損|虧損擴大|重組|contract\s+terminat(?:ion|ed)|terminat(?:e|ing|ion)\s+(?:the\s+)?(?:administrative\s+)?(?:contract|project|lease|agreement)|project\s+(?:exit|withdrawal|cancellation|delay)|withdraw(?:s|ing|n)?\s+from|exits?\s+(?:taiwan|market|offshore\s+wind)|\bdelist(?:ed|ing)?\b|performance\s+bond|\bdefault(?:ed|ing)?\b|\bdelay(?:ed|s)?\b|write-?down|impairment|arbitration|halt(?:ed|ing)?\s+(?:work|construction|project)|stop-?work(?:\s+order)?|lease\s+suspension|revocation|force\s+majeure|cost\s+overrun|supply\s+chain\s+bottleneck|undersubscribed|unallocated|restructuring/i;

export function determineArticleScope(
  text: string,
  isDedicatedWindFeed: boolean,
  passedWindGate: boolean
): ArticleScope {
  if (isDedicatedWindFeed || passedWindGate) {
    return 'offshore_wind';
  }
  if (
    OTHER_RENEWABLE_ONLY_KEYWORDS.test(text) &&
    !ENERGY_SYSTEM_ONLY_KEYWORDS.test(text)
  ) {
    return 'other_renewable';
  }
  return 'energy_system';
}

const ONSHORE_INFRA_ONLY =
  /\bonshore\s+(?:substation|converter|cable|grid|landing|interconnect(?:ion)?|terminal|trench|vault|facility|hub|route|connection)\b/gi;

const ONSHORE_ONLY_KEYWORDS =
  /\bonshore\b|陸域風電|陸上風電|陸上風力|陸上風車|육상\s*풍력|陆上风电|陆域风电|陆上风场|陆地风电/i;

const OFFSHORE_OR_FLOATING_MARKER =
  /offshore|floating|subsea|monopile|jacket\s+foundation|transition\s+piece|suction\s+(?:bucket|caisson)|export\s+cable|inter-?array\s+cable|Cadeler|Seaway\s*7|\bFLOWRA\b|TOWIA|浮体式洋上風力技術研究組合|\bwtiv\b|\bcsov\b|\bsov\b|\bctv\b|\bowf\b|\bhvdc\b|\bar[6-8]\b|array\s+cable|nacelle|離岸|離岸風|离岸|海上|漂浮式|深远海|海缆|海底电缆|单桩|导管架|浮動式|浮式|水下基礎|海纜|海底電纜|洋上|浮体式|着床式|再エネ海域利用法|해상|부유식|Hornsea|Dogger\s+Bank|Vineyard\s+Wind|Empire\s+Wind|Baltic\s+Power|ScotWind|Gippsland|Changhua|Greater\s+Changhua|Hai\s+Long|Fengmiao|Yunneng|Yunlin|Zhong\s*Neng|Youde|Hai\s*Xia|Chu[\s-]*Feng|大彰化|海龍|渢妙|允能|彰芳|西島|海盛|又德|海鼎|海峽風場|海峽離岸|海峽[一二12]號|竹風|玉山風場|玉山離岸|大肚風場|大肚離岸|蔚藍海|海廣|海碩|環洋|雲林離岸/i;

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
  rawCategories: string[] = [],
  options: { scope?: ArticleScope } = {}
): TopicTag[] {
  const scores = new Map<TopicTag, number>();
  const addScore = (tag: TopicTag, pts: number) => {
    scores.set(tag, (scores.get(tag) || 0) + pts);
  };

  const text = `${title} ${summary}`;
  const isWindHeadline = WIND_HEADLINE_STRONG.test(title) || evaluateWindGate(title).passed;
  const isNonWindHeadline =
    NON_WIND_ENERGY_KEYWORDS.test(title) ||
    POWER_MARKET_GRID_TERMS.test(title) ||
    ENERGY_MIX_POLICY_TERMS.test(title);
  const hasAnyWind = evaluateWindGate(text).passed;
  const isNonWindScope =
    options.scope === 'energy_system' || options.scope === 'other_renewable';
  const isPrimarilyNonWind =
    isNonWindScope ||
    (isNonWindHeadline && !isWindHeadline) ||
    ((NON_WIND_ENERGY_KEYWORDS.test(text) ||
      POWER_MARKET_GRID_TERMS.test(text) ||
      ENERGY_MIX_POLICY_TERMS.test(text)) &&
      !hasAnyWind);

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
    if (/safety|incident|o&m|accident|health\s+and\s+safety/.test(c)) addScore('Safety & Incidents', 5);
    if (/security|legal|trade|dispute|cyber/.test(c)) addScore('Security, Legal & Trade', 5);
    if (/decommission|recycl|circular/.test(c)) addScore('Decommissioning & Circularity', 5);
    if (/environment|ecology|wildlife|eia|dolphin/.test(c)) addScore('Environment & Ecology', 5);
  }

  if (PROJECT_RISK_EXIT_KEYWORDS.test(text)) {
    addScore('Project Risk & Exits', PROJECT_RISK_EXIT_KEYWORDS.test(title) ? 6 : 5);
  }

  if (SAFETY_INCIDENT_TERMS.test(text)) {
    addScore('Safety & Incidents', SAFETY_INCIDENT_TERMS.test(title) ? 6 : 5);
  }

  if (SECURITY_LEGAL_TRADE_TERMS.test(text)) {
    addScore('Security, Legal & Trade', SECURITY_LEGAL_TRADE_TERMS.test(title) ? 6 : 5);
  } else if (/\bMingyang\b|\bMing\s+Yang\b|明陽/i.test(text)) {
    const hasSecurityContext =
      /\b(?:security|cyber|ban|restrict|block|software|remote|uk|britain|eu|europe|germany|nzia|review|spy)\b|資安|中資|審查|禁令|封殺/i.test(
        text
      );
    addScore('Security, Legal & Trade', hasSecurityContext ? 5 : 2);
  }

  if (DECOMMISSIONING_CIRCULARITY_TERMS.test(text)) {
    addScore(
      'Decommissioning & Circularity',
      DECOMMISSIONING_CIRCULARITY_TERMS.test(title) ? 6 : 5
    );
  }

  if (ENVIRONMENT_ECOLOGY_TERMS.test(text)) {
    addScore('Environment & Ecology', ENVIRONMENT_ECOLOGY_TERMS.test(title) ? 6 : 5);
  }

  if (POWER_MARKET_GRID_TERMS.test(text)) {
    addScore(
      'Power Market & Grid',
      isPrimarilyNonWind || POWER_MARKET_GRID_TERMS.test(title) ? 6 : 3
    );
  }

  if (ENERGY_MIX_POLICY_TERMS.test(text)) {
    addScore(
      'Energy Mix & Policy',
      isPrimarilyNonWind || ENERGY_MIX_POLICY_TERMS.test(title) ? 6 : 3
    );
  }

  if (
    /浮動式|浮式風|漂浮式|深远海|深遠海|浮動平台|浮式風機|浮動式示範|浮式示範|示範計畫|示範風場|2\+1案|浮台|深海維運|半潛式|半潜式|張力腿|张力腿|動態海纜|动态海缆|深水區|浮体式|浮体|浮体式洋上風力技術研究組合|\bFLOWRA\b|부유식|floating\s+(?:offshore\s+)?wind|semi-submersible|\bspar\b|\btlp\b|tension-?leg|dynamic\s+cable|mooring(?:\s+line)?|BlueFloat|Principle\s+Power|BW\s+Ideol|Hexicon|Celtic\s+Sea|Utsira\s+Nord/i.test(
      text
    )
  ) {
    addScore('Floating Wind', 5);
  }

  if (
    /經濟部|能源署|產發署|行政院|環境部|交通部|海委會|海保署|標準局|標檢局|國發會|立法院|立院|單一服務窗口|TOWIA|台灣離岸風電產業協會|中長期離岸風電|中長期發展規劃|鬆綁國產化|彈性國產化|ESG評分|(?:離岸風|風電|能源|2039).{0,8}遠景(?!能源)|(?:離岸風|風電|能源|2039|淨零).{0,8}路徑圖|浮動式示範.{0,16}躉購|國家能源局|国家能源局|国家发改委|发改委|自然资源部|生态环境部|工信部|国务院|十四五|十五五|深远海管理|海域使用|用海审批|国补|省补|能源法|管理办法|skills\s+hub|離岸風電人才|海事訓練|\bGWO\b|Global\s+Wind\s+Organi[sz]ation|\bTIWTC\b|台灣風能訓練|風訓中心|高科大|\bNKUST\b|\bOPITO\b|\bIMCA\b|人才培育|技術移轉|在地供應鏈|人材育成|전문인력|현지화|local\s+content\s+requirement|(?:wind|offshore|local).{0,12}\bLCR\b|政府|部長|次長|經濟部長|官員|政策|法規|條例|電業法|國產化|在地化|躉購|保底|併網展延|放寬|放行|補貼|能源轉型|二次能源轉型|淨零|賴建信|郭智輝|龔明鑫|経産省|経済産業省|国交省|国土交通省|環境省|再エネ海域利用法|海域利用法改正|促進区域|有望区域|\bEEZ\b|排他的経済水域|排他經濟海域|GI基金|グリーンイノベーション基金|\bNEDO\b|制度|補助金|産業通商資源部|산업통상자원부|산업부|기후에너지환경부|\bMCEE\b|해상풍력발전추진단|해수부|국회|특별법|정책|규제|국산화|government|gov't|ministry|minister|moea|motie|meti|mlit|doe|boem|crown\s+estate|desnz|neso|european\s+commission|net-zero\s+industry\s+act|\bnzia\b|special\s+act|\broadmap\b|industrial\s+relevance\s+program|authority|authorities|regulator|regulatory|policy|policies|legislation|subsidy|localization|local\s+content|energy\s+transition|president|mayor/i.test(
      text
    )
  ) {
    addScore('Government & Policy', 4);
  }

  if (
    /區塊開發|Round\s*3\.[1-5]|R3\.[1-5]|區塊\s*3-[1-5]|3之[3-5]|容量分配結果|\bAR[6-8]\b|Allocation\s+Round\s*[6-8]|Clean\s+Industry\s+Bonus|\bGEA-?5\b|strike\s+price|lease\s+sales?|2\+1|選商|選商規則|選商機制|遴選|備標|送件|競標|招標|決標|開標|流標|截標|標案|投標|得標金額|竞配|竞争性配置|核准|招标|中标|中标候选人|公示|开标|流标|海风竞配|用海批复|环评批复|项目核准|政府電子採購網|開發權|籌設許可|電業執照|容許使用|環評|環差|環境影響評估|環評書件|海纜上岸|審查|許可|行政契約|申設|代墊工程款|優分析|UAnalyze|公募|再公募|評価方式|価格点|長期脱炭素電源オークション|ラウンド|第[1234]弾|事業者選定|セントラル方式|\bJOGMEC\b|環境アセス|アセスメント|占有許可|입찰|경쟁입찰|공모|고정가격계약|공공주도|집적화단지|계획입지|중기계획|고정가격.{0,10}25년|25년.{0,10}고정가격|55\s*GW|2\.2\s*GW|RPS\s*폐지|환경영향평가|발전사업허가|공유수면|auction|re-?auction|tender|bid\b|bidding|bid\s+review|scoring\s+(?:flaw|rule|system|criteria|weight)|price\s+score|cfd|permitting|permit|consent|consenting|planning|allocation|lease\s+auction|site\s+exclusivity|eia\b|round\s*[1-4]|BNetzA|Bundesnetzagentur|IJmuiden\s+Ver|Nederwiek|ORESS|Sørlige\s+Nordsjø|New\s+York\s+Bight|Gulf\s+of\s+Maine|Wind\s+Energy\s+Area|\bWEA\b|Construction\s+and\s+Operations\s+Plan|Record\s+of\s+Decision/i.test(
      text
    )
  ) {
    addScore('Tenders & Permitting', 4);
  }

  if (
    /航港局|漁業署|海巡署|海事局|航行通告|航行警告|礙航公告|航船布告|航行安全|航行空間|航道|海事工程|水下聲學量測|海床測繪|漁業補償|漁業補償基準|共存共榮經費|漁業聯絡人|拖網|農業部.{0,12}(?:漁業|風電|補償)|漁會(?:協商|抗議|反彈)?|漁民(?:抗議|陳情|補償)|漁權(?:爭議|補償)|海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|埋設深度|走錨|權宜輪|灰色地帶|海事人員|本國籍船員|外籍船員|船員荒|缺工.{0,10}(?:海事|船員|風電)|(?:海事|船員|風電).{0,10}缺工|基地港|運維港|船員不足|해사인력|seafarer|cabotage|maritime\s+labor|sea\s+survival|port\s+marshalling|風電維運船|安裝船|佈纜船|布纜船|敷設船|工作船|維運船|工程船|風電船|運輸船|自升式|施工船|风电安装船|运维船|铺缆船|敷缆船|海工船|吊装船|海事工程|母港|船舶|造船|船廠|海上模擬|動態定位|動態補償棧橋|東方風能|Orient Wind Power|Orient Adventurer|嘉時航運|MP Wind Archer|\bPKR\b|台船環海|\bCDWE\b|SEAONICS|翡翠輪|Green Jade|Jan\s+De\s+Nul|Boskalis|Van\s+Oord|Cadeler|Seaway\s*7|Subsea\s*7|DeepOcean|\bVard\b|Westcon|商船三井|\bMOL\b|日本郵船|\bNYK\b|五洋建設|Penta-Ocean|清水建設|Blue\s+Wind|台中港|臺中港|台北港|臺北港|興達港|高雄港|安平港|港埠|作業船|SEP船|港湾|설치선|전용항만|조선소|\bwtiv\b|\bsov\b|\bcsov\b|\bctv\b|vessel|cable[- ]?lay(?:ing)?\s+vessel|service\s+operation\s+vessel|offshore\s+support\s+vessel|crew\s+transfer\s+vessel|heavy[- ]?lift|heavy\s+transport\s+vessel|jack-?up|walk-to-work|\bW2W\b|\bDP[23]\b|fallpipe|rock\s+dumping|trencher|cable\s+burial|Jones\s+Act|shipyard|maritime|navigation\s+warning|gangway|fisheries\s+compensation|fishermen(?:'s)?\s+(?:protest|dispute)|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)|gray[- ]zone/i.test(
      text
    )
  ) {
    addScore('Vessel & Maritime', 5);
  }

  if (
    /聯貸|銀行聯貸|八大公股|融資|融资|融保|國家融資保證(?:機制|中心)?|融資保證|信保|綠電信保|可融資性|bankability|專案融資|綠色金融|貸款|贷款|綠電交易|绿电交易|企業購電|買綠電|購售電|购售电|綠電轉供|綠電分售|綠電採購|小額綠電|餘電收購|迴避成本|台灣智慧電能|台智電|\bTSEE\b|泛官股售電|綠市集|餘電|電力交易市場|輔助服務|電力週報|\bT-REC\b|再生能源憑證|憑證中心|\bPOXA\b|璞克斯|\bRE100\b|24\/7\s*CFE|hourly\s+matching|Scope\s*2|\bSBTi\b|碳交所|Carbon\s+Exchange|併購|并购|股權出售|股权出售|出售股權|壽險|國泰人壽|\bCathay\s+Life\b|合資|合资|反壟斷|反垄断|入股|股權|股权|外資投資|發債|綠色債|募资|ファイナンス|プロジェクトファイナンス|出資|買収|株式|撤退|採算|\bPF\b|프로젝트 파이낸싱|투자|지분|인수|금융|전력구매계약|\bREC\b|\bDPPA\b|finan|loan|acquire|acquisition|stake(?:\s+sale)?|equity|\bfund(?:s|ing)?\b|cppa|\bppa\b|offtake|green\s+power|wheeling|revenue|earnings|\bbank(?:ing|s)?\b|credit|vintage|merger\s+clearance|divest(?:ment|ing|s)?|take-private|joint\s+venture|\bM&A\b|\bBCFR\b|farm-?down/i.test(
      text
    )
  ) {
    addScore('Finance & CPPA', 5);
  }

  if (
    /公開資訊觀測站|海洋科技產業創新專區|MTIC|重訊|在手訂單|統包|\bturnkey\b|世紀鋼|世紀風電|世紀能源|永冠|森崴|富崴能源|台船|CSBC|DEME|興達海基|上緯|華新麗華|華新卡萊威|華新海纜|Walsin|NKT|大亞|天力|金豐|東元|中興電|華城|亞力電機|台朔重工|銘榮元|明阳智能|金风科技|远景能源|电气风电|运达股份|东方电气|三一重能|中船海装|海装风电|整机|风电机组|塔筒|主轴承|齿轮箱|下线|签约|采购|订单|水下基礎|套筒|單樁|单桩|管架式|导管架|鋼構|轉接段|transition\s+piece|suction\s+(?:bucket|caisson)|gravity-?based|\bGBS\b|scour\s+protection|葉片|叶片|(?<![排抽送吹通冷暖電电])風機|(?<![排抽送吹通冷暖电])风机|變壓器|海纜|海缆|海底電纜|海底电缆|海纜廠|海底電纜廠|export\s+cables?|inter-?array\s+cables?|cable\s+protection\s+system|\bCPS\b|採購|合約|得標|訂單|供應鏈|供应链|供應商|供應鏈韌性|厚鋼板|稀土|重稀土|釹鐵硼|永磁|永久磁鐵|Tier-?1\s+supplier|technician\s+shortage|talent\s+pipeline|working\s+at\s+heights|port\s+marshalling|supply\s+chain\s+resilience|heavy-?plate\s+steel|\bNdFeB\b|neodymium|dysprosium|permanent\s+magnets?|direct-?drive\s+magnets?|サプライチェーン強靱化|サプライチェーン|モノパイル|ジャケット|基礎|海底ケーブル|風車|ブレード|ナセル|受注|계약|수주|공급망|터빈|하부구조물|모노파일|재킷|해저케이블|두산에너빌리티|한화오션|씨에스윈드|세아윈드|SK오션플랜트|SK\s*Oceanplant|GS엔텍|GS\s*Entec|LS전선|LS\s*Cable|LS마린솔루션|LS\s*Marine\s+Solution|현대건설|현대스틸산업|foundation|turbine|cable|epc|contract|supply\s+chain|manufacturer|monopile|jacket\s+foundation|nacelle|array\s+cable|blade|tower|geotechnical|subsea|siemens\s+gamesa|vestas|ge\s+vernova|goldwind|doosan|hanwha|hyundai|cs\s+wind|direct-?drive|gearbox|\b(?:15|18|20|22|25|26)\s*MW\b/i.test(
      text
    )
  ) {
    addScore('Supply Chain & Contracts', 3);
  }

  if (
    /併網|并网|全容量并网|併聯點|電網|电网|電網強韌|強韌電網|變電站|升降壓站|升压站|海上升压站|輸電|输电|特高壓|特高压|柔直|柔性直流|换流站|南電北送|中電北送|配電|饋線|儲能|储能|新型储能|光儲合一|表後儲能|表前儲能|E-dReg|\bdReg\b|\bsReg\b|調頻備轉|即時備轉|補充備轉|構網型儲能|构网型储能|grid-?forming|synchronous\s+condenser|\bstatcom\b|offshore\s+converter|海上換流站|微電網|microgrid|棄風|弃风|限電|限电|消纳|降載|降頻|電網壅塞|interconnection\s+queue|grid\s+queue|long-duration\s+energy\s+storage|\bLDES\b|flow\s+battery|液流電池|sodium-?ion|系統連系|送電網|送電線|連系線|変電所|蓄電池|電力網|계통|전력망|송전|변전소|공동접속설비|에너지저장|ESS|substation|grid|transmission|interconnect|storage|\bbess\b|curtailment|\bHVDC\b/i.test(
      text
    )
  ) {
    addScore('Grid & Storage', 3);
  }

  if (
    !isPrimarilyNonWind &&
    /商轉|商运|投产|投运|完工|併聯|全數併網|全容量并网|并网发电|併網目標|首台风机|吊装完成|安裝|吊裝|吊装|運維|运维|維運|開工|开工|動工|離岸風場|海上风电项目|风电场|風電場|海龍|渢妙|大彰化|彰芳|西島|中能風場|中能離岸|允能|雲林離岸|雲林風場|Yunlin\s+offshore|海洋風電|台電二期|海盛|又德|海鼎|海峽風場|海峽離岸|海峽[一二12]號|竹風|玉山風場|玉山離岸|大肚風場|大肚離岸|蔚藍海|海廣|海碩|環洋|台亞風能|韋能|EnergyOMNI|全能源|IEC\s+Class\s+T|(?:IEC\s+)?Class\s+T.{0,24}(?:wind|turbine|offshore|風機|風電|洋上)|T級認證|耐颱|抗颱|typhoon-?class|順槳|運転開始|着工|建設|保守|点検|洋上風力発電所|響灘|Hibikinada|준공|착공|상업운전|가동|단지|운영|유지보수|전남해상풍력|Jeonnam\s+Offshore\s+Wind|낙월|Nakwol|추자|Chuja|해송|Haesong|wind[\s-]+farm|installation|installed|commissioned|commissioning|full\s+capacity|full\s+throttle|operation|o&m|construction|milestone|remediation|commercial\s+operation(?:\s+date)?|bandibuli|dogger\s+bank|nordlicht|he\s+dreiht|hornsea|vineyard\s+wind|empire\s+wind|baltic\s+power|scotwind|gippsland|star\s+of\s+the\s+south/i.test(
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
    if (options.scope === 'energy_system' || POWER_MARKET_GRID_TERMS.test(text)) {
      return ['Power Market & Grid'];
    }
    if (options.scope === 'other_renewable' || isPrimarilyNonWind) {
      return ['Energy Mix & Policy'];
    }
    return ['Wind Farm Update'];
  }
  return ranked;
}

export const ENTITY_FEATURE_PATTERNS: {
  key: string;
  label: string;
  pattern: RegExp;
}[] = [
  { key: 'entity:hai_long', label: 'Hai Long / 海龍', pattern: /海龍|\bHai\s+Long\b/i },
  { key: 'entity:fengmiao', label: 'Fengmiao / 渢妙', pattern: /渢妙|\bFengmiao(?:\s*[23])?\b/i },
  { key: 'entity:greater_changhua', label: 'Greater Changhua / 大彰化', pattern: /大彰化|Greater\s+Changhua|Changhua\s+offshore/i },
  { key: 'entity:formosa', label: 'Formosa / 海洋風電', pattern: /海洋風電|\bFormosa\s*[1-6]\b|海廣|海碩/i },
  { key: 'entity:yunneng', label: 'Yunneng / 允能·雲林', pattern: /允能|\bYunneng\b|雲林離岸|雲林風場|\bYunlin\s+offshore\b/i },
  { key: 'entity:zhong_neng', label: 'Zhong Neng / 中能', pattern: /(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|\bZhong\s*Neng\b/i },
  { key: 'entity:changfang_xidao', label: 'Changfang-Xidao / 彰芳西島', pattern: /彰芳|西島|\bChangfang\b|\bXidao\b/i },
  { key: 'entity:taipower_p2', label: 'Taipower Phase 2 / 台電二期', pattern: /台電二期/i },
  { key: 'entity:haisheng', label: 'Haisheng / 海盛', pattern: /海盛/i },
  { key: 'entity:haiding', label: 'Haiding / 海鼎', pattern: /海鼎/i },
  { key: 'entity:youde', label: 'Youde / 又德', pattern: /又德|\bYoude\b/i },
  { key: 'entity:hai_xia', label: 'Hai Xia / 海峽風場', pattern: /海峽風場|海峽離岸|海峽[一二12]號|\bHai\s*Xia\b/i },
  { key: 'entity:chu_feng', label: 'Chu-Feng / 竹風', pattern: /竹風風場|竹風離岸|竹風電力|\bChu[\s-]*Feng\b/i },
  { key: 'entity:yushan', label: 'Yushan / 玉山風場', pattern: /玉山風場|玉山離岸|\bYushan\s+(?:offshore|wind)\b/i },
  { key: 'entity:dadu', label: 'Dadu / 大肚風場', pattern: /大肚風場|大肚離岸|大肚一號|\bDadu\s+(?:offshore|wind|No\.?\s*1|1)\b/i },
  { key: 'entity:azure_changhua', label: 'Azure / 蔚藍海', pattern: /蔚藍海彰化|蔚藍海風電|蔚藍海風場|蔚藍海離岸/i },
  { key: 'entity:huanyang', label: 'Huanyang / 環洋', pattern: /環洋離岸|環洋風場/i },
  { key: 'entity:risk_exits', label: 'Risk & Exits / 退場與違約', pattern: /終止行政契約|行政契約終止|解除契約|解約|撤案|退場|棄標|履約保證金|沒收保證金|履保|欠繳|違約|下市|工程延宕|延宕|法電再生能源|EDF\s+Power\s+Solutions|工程會.{0,12}(?:爭議|調解|仲裁|求償|履約)|爭議調解|停損|虧損擴大|contract\s+terminat|terminat(?:e|ing|ion)\s+(?:the\s+)?(?:administrative\s+)?(?:contract|project|lease|agreement)|project\s+(?:exit|delay)|performance\s+bond|\bdelist|stop-?work(?:\s+order)?|lease\s+suspension|force\s+majeure|undersubscribed/i },
  { key: 'entity:orsted', label: 'Ørsted / 沃旭', pattern: /沃旭|\bOrsted\b|\bØrsted\b|오스테드/i },
  { key: 'entity:synera', label: 'Synera / 風睿', pattern: /風睿(?:能源)?|\bSynera\b|\bSRE\b/i },
  { key: 'entity:cip', label: 'CIP / 哥本哈根基礎建設', pattern: /\bCIP\b|哥本哈根基礎建設/i },
  { key: 'entity:taiya', label: 'Taiya / 台亞風能', pattern: /台亞風能|\bTaiya\b/i },
  { key: 'entity:vena', label: 'Vena Energy / 韋能', pattern: /韋能|Vena\s+Energy|베나에너지/i },
  { key: 'entity:northland', label: 'Northland / 北陸能源', pattern: /北陸能源|\bNorthland\b/i },
  { key: 'entity:rwe', label: 'RWE / 萊茵', pattern: /\bRWE\b|萊茵再生能源|萊茵集團/i },
  { key: 'entity:edf', label: 'EDF / 法電', pattern: /\bEDF\b|法國電力|法電(?:再生能源)?/i },
  { key: 'entity:corio', label: 'Corio / 科理歐', pattern: /\bCorio\b|科理歐|코리오/i },
  { key: 'entity:jera', label: 'JERA / 捷熱', pattern: /\bJERA\b|捷熱/i },
  { key: 'entity:century_wind', label: 'Century Wind / 世紀鋼', pattern: /世紀鋼|世紀風電|世紀能源|Century\s+Wind|Century\s+Energy/i },
  { key: 'entity:shinfox', label: 'Shinfox / 森崴·富崴', pattern: /森崴|富崴能源|\bShinfox\b/i },
  { key: 'entity:yeong_guan', label: 'Yeong Guan / 永冠', pattern: /永冠|Yeong\s+Guan/i },
  { key: 'entity:dong_fang', label: 'Dong Fang / 東方風能', pattern: /東方風能|Dong\s+Fang|Orient\s+Wind\s+Power|Orient\s+Adventurer/i },
  { key: 'entity:pkr', label: 'PKR Offshore / 嘉時航運', pattern: /嘉時航運|MP\s+Wind\s+Archer|\bPKR\b/i },
  { key: 'entity:cdwe', label: 'CDWE / 台船環海', pattern: /台船環海|台船|\bCSBC\b|\bCDWE\b/i },
  { key: 'entity:hsinda', label: 'Hsinda Marine / 興達海基', pattern: /興達海基/i },
  { key: 'entity:swancor', label: 'Swancor / 上緯', pattern: /上緯|\bSwancor\b/i },
  { key: 'entity:tien_li', label: 'Tien Li / 天力', pattern: /天力/i },
  { key: 'entity:walsin', label: 'Walsin & NKT / 華新麗華', pattern: /華新麗華|華新卡萊威|華新海纜|\bNKT\b/i },
  { key: 'entity:fortune_elec', label: 'Fortune Electric / 華城', pattern: /華城/i },
  { key: 'entity:teco', label: 'TECO / 東元', pattern: /東元/i },
  { key: 'entity:chem', label: 'CHEM / 中興電', pattern: /中興電/i },
  { key: 'entity:zonal_dev', label: 'Zonal Dev / 區塊開發', pattern: /區塊開發|Round\s*3\.[1-5]|R3\.[1-5]|區塊\s*3-[1-5]|3之[3-5]/i },
  { key: 'entity:localization', label: 'Localization / 國產化', pattern: /國產化|鬆綁國產化|彈性國產化|localization|local\s+content/i },
  { key: 'entity:towia', label: 'TOWIA / 離岸風電協會', pattern: /\bTOWIA\b|台灣離岸風電產業協會/i },
  { key: 'entity:moea_ea', label: 'MOEA & EA / 經濟部能源署', pattern: /經濟部|能源署|產發署|\bMOEA\b/i },
  { key: 'entity:motcmpb_fa', label: 'MOTCMPB & FA / 航港局·漁業署', pattern: /航港局|漁業署|礙航公告/i },
  { key: 'entity:moenv', label: 'MOENV EIA / 環境部環評', pattern: /環境部|環評/i },
  { key: 'entity:taipower', label: 'Taipower / 台電', pattern: /台電|\bTaipower\b/i },
  { key: 'entity:tsmc', label: 'TSMC / 台積電', pattern: /台積電|\bTSMC\b/i },
  { key: 'entity:tsee', label: 'TSEE / 台灣智慧電能', pattern: /台灣智慧電能|台智電|\bTSEE\b/i },
  { key: 'entity:cppa', label: 'CPPA & T-REC / 購售電與憑證', pattern: /\bCPPA\b|\bPPA\b|購售電|綠電交易|企業購電|綠電轉供|小額綠電|\bT-REC\b|再生能源憑證|\bRE100\b|24\/7\s*CFE/i },
  { key: 'entity:floating', label: 'Floating Wind / 浮動式', pattern: /浮動式風|浮式風|浮動式示範|浮式示範|\bFLOWRA\b|浮体式洋上風力技術研究組合|floating\s+(?:offshore\s+)?wind/i },
  { key: 'entity:fisheries', label: 'Fisheries / 漁業補償·漁會', pattern: /漁業補償|共存共榮經費|漁業聯絡人|漁會|漁民|漁權|漁業署|拖網|fisheries|fishermen/i },
  { key: 'entity:cable_security', label: 'Cable Resilience / 海纜安全·灰色地帶', pattern: /海纜安全|海纜斷裂|海纜保護|海底電纜遭?破壞|海底電纜斷裂|切斷海纜|埋設深度|走錨|權宜輪|灰色地帶|海巡署|subsea\s+cable\s+(?:sabotage|damage|cut|rupture|security|resilience)|gray[- ]zone/i },
  { key: 'entity:curtailment', label: 'Curtailment / 棄風·限電', pattern: /棄風|限電|降載|降頻|電網壅塞|curtailment|grid\s+congestion/i },
  { key: 'entity:ports', label: 'Ports / 港口基建', pattern: /台中港|臺中港|台北港|臺北港|興達港|高雄港|安平港|馬公港/i },
  { key: 'entity:safety_incidents', label: 'Safety & Incidents / 工安事故', pattern: SAFETY_INCIDENT_TERMS },
  { key: 'entity:security_legal', label: 'Security & Legal / 資安與法務貿易', pattern: SECURITY_LEGAL_TRADE_TERMS },
  { key: 'entity:circularity', label: 'Circularity / 除役與葉片回收', pattern: DECOMMISSIONING_CIRCULARITY_TERMS },
  { key: 'entity:ecology', label: 'Ecology / 白海豚與生態', pattern: ENVIRONMENT_ECOLOGY_TERMS },
  { key: 'entity:typhoon_resilience', label: 'Typhoon Resilience / 耐颱抗震', pattern: /IEC\s+Class\s+T|(?:IEC\s+)?Class\s+T.{0,24}(?:wind|turbine|offshore|風機|風電|洋上)|(?:wind|turbine|offshore|風機|風電|洋上).{0,24}Class\s+T|T級認證|耐颱|抗颱|typhoon-?class|順槳|(?:颱風|台風|\btyphoon\b).{0,24}(?:離岸風|風電|風機|葉片|wind\s*farm|turbine|offshore)|(?:離岸風|風電|風機|葉片|wind\s*farm|turbine|offshore).{0,24}(?:颱風|台風|\btyphoon\b)/i },
  { key: 'entity:workforce_gwo', label: 'Workforce & GWO / 人才培訓', pattern: /\bGWO\b|Global\s+Wind\s+Organi[sz]ation|\bTIWTC\b|台灣風能訓練|風訓中心|高科大|\bNKUST\b|\bOPITO\b|\bIMCA\b|sea\s+survival|working\s+at\s+heights|seafarer|cabotage|maritime\s+labor|technician\s+shortage|talent\s+pipeline|skills\s+hub|海事人員|本國籍船員|外籍船員|船員荒|離岸風電人才|海事訓練|人材育成|船員不足|전문인력|해사인력/i },
  { key: 'entity:carbon_pricing', label: 'Carbon Pricing / 碳定價與ETS', pattern: /\b(?:TW|EU|UK|K|GX)-?ETS\b|\bQCPS\b|\bCBAM\b|GXリーグ|排出量取引|배출권거래제|탄소국경조정제도|總量管制與排放交易|自主減量計畫|碳費|碳稅|碳權|碳交所|碳洩漏|碳定價|carbon\s+(?:fee|tax|pricing|credit|leakage)|emissions\s+trading/i },
  { key: 'entity:critical_minerals', label: 'Critical Minerals & Tariffs / 稀土與關稅', pattern: /關鍵礦物|稀土|重稀土|釹鐵硼|永磁|永久磁鐵|重要鉱物|レアアース|永久磁石|핵심광물|희토류|영구자석|critical\s+minerals?|rare\s+earths?|\bNdFeB\b|neodymium|dysprosium|permanent\s+magnets?|\bFEOC\b|anti-?dumping|countervailing|Section\s+(?:232|301)|\bCRMA\b/i },
  { key: 'entity:hydrogen_ccus', label: 'Hydrogen, Ammonia & CCUS / 氫氨與碳捕捉', pattern: /\bCCUS\b|\bCCS\b(?!\s*(?:style|sheet|grid|flexbox|html))|碳捕捉|碳捕獲|碳封存|carbon\s+(?:capture|storage)|CCS回収|탄소포집|綠氫|藍氫|混氫|混氨|綠氨|氫能專區|電解製氫|水素基本戦略|アンモニア混焼|청정수소|\bCHPS\b|암모니아\s*혼소|e-?methanol|green\s+methanol|\bPtX\b|power-to-X|offshore\s+hydrogen|(?:green|blue|clean)\s+hydrogen|green\s+ammonia/i },
  { key: 'entity:ma_investors', label: 'M&A & Insurers / 併購與壽險', pattern: /併購|股權出售|出售股權|壽險|國泰人壽|\bCathay\s+Life\b|合資|反壟斷|merger\s+clearance|divest(?:ment|ing|s)?|take-private|joint\s+venture|\bM&A\b|\bBCFR\b|farm-?down|stake\s+sale/i },
  { key: 'entity:solar_pv', label: 'Solar PV / 太陽能光電', pattern: new RegExp(`太陽能|${SOLAR_OPTICAL_SAFE_REGEX_SRC}|農地.{0,10}(?:光電|太陽能|種電|變更|禁建)|雲豹能源|太陽光|メガソーラー|태양광|solar|photovoltaic`, 'i') },
  { key: 'entity:geothermal', label: 'Geothermal / 地熱發電', pattern: new RegExp(`地熱|深層地熱|增強型地熱|\\bEGS\\b|地熱井|豐宇綠能|${GEOTHERMAL_SITE_SAFE_REGEX_SRC}|geothermal`, 'i') },
  { key: 'entity:ocean_energy', label: 'Ocean Energy / 海洋能', pattern: /海洋能|波浪發電|波浪能|海流發電|\bEco\s+Wave\b|ocean\s+energy|wave\s+power/i },
  { key: 'entity:nuclear', label: 'Nuclear / 核能', pattern: /核電|核能|核管法|延役條例|原発|原子力|원전|nuclear\s+(?:power|plant|reactor|energy)/i },
  { key: 'entity:hydro', label: 'Hydro / 水力', pattern: /水力|抽蓄|수력|양수|hydropower|hydroelectric/i },
  { key: 'entity:tepco', label: 'TEPCO / 東京電力', pattern: /\bTEPCO\b|東京電力|東電/i },
  { key: 'entity:renova', label: 'Renova / レノバ', pattern: /\bRenova\b|レノバ/i },
  { key: 'entity:mitsubishi', label: 'Mitsubishi / 三菱商事', pattern: /Mitsubishi|三菱商事/i },
  { key: 'entity:marubeni', label: 'Marubeni / 丸紅', pattern: /\bMarubeni\b|丸紅/i },
  { key: 'entity:sumitomo', label: 'Sumitomo / 住友商事', pattern: /\bSumitomo\b|住友商事/i },
  { key: 'entity:eneos', label: 'ENEOS', pattern: /\bENEOS\b/i },
  { key: 'entity:meti', label: 'METI / 経産省', pattern: /\bMETI\b|経産省|経済産業省|\bJOGMEC\b|\bNEDO\b/i },
  { key: 'entity:akita', label: 'Akita / 秋田', pattern: /\bAkita\b|\bNoshiro\b|\bYurihonjo\b|秋田|能代|由利本荘/i },
  { key: 'entity:choshi', label: 'Choshi / 銚子', pattern: /\bChoshi\b|銚子/i },
  { key: 'entity:ishikari', label: 'Ishikari / 石狩', pattern: /\bIshikari\b|石狩/i },
  { key: 'entity:goto', label: 'Goto / 五島', pattern: /\bGoto\b|五島/i },
  { key: 'entity:hibikinada', label: 'Hibikinada / 響灘·北九州', pattern: /響灘|Hibikinada|北九州|Kitakyushu/i },
  { key: 'entity:kepco', label: 'KEPCO / 한전', pattern: /\bKEPCO\b|한전|한국전력/i },
  { key: 'entity:doosan', label: 'Doosan / 두산에너빌리티', pattern: /\bDoosan\b|두산에너빌리티/i },
  { key: 'entity:hanwha_ocean', label: 'Hanwha Ocean / 한화오션', pattern: /Hanwha\s+Ocean|한화오션/i },
  { key: 'entity:sk_eco_eternix', label: 'SK / SK오션·에코·이터닉스', pattern: /SK\s+ecoplant|SK\s+eternix|SK\s*Oceanplant|SK에코플랜트|SK이터닉스|SK오션플랜트/i },
  { key: 'entity:ls_cable', label: 'LS Cable / LS전선·마린', pattern: /LS\s*Cable|LS전선|LS\s*Marine\s+Solution|LS마린솔루션/i },
  { key: 'entity:cs_wind', label: 'CS Wind / 씨에스윈드', pattern: /CS\s+Wind|씨에스윈드/i },
  { key: 'entity:seah_wind', label: 'SeAH Wind / 세아윈드', pattern: /SeAH\s+Wind|세아윈드/i },
  { key: 'entity:equinor', label: 'Equinor / 에퀴노르', pattern: /\bEquinor\b|에퀴노르/i },
  { key: 'entity:motie', label: 'MOTIE & MCEE / 산업부·기후부', pattern: /\bMOTIE\b|\bMCEE\b|산업통상자원부|산업부|기후에너지환경부|해상풍력발전추진단/i },
  { key: 'entity:sinan', label: 'Sinan / 신안', pattern: /\bSinan\b|\bShinan\b|신안/i },
  { key: 'entity:anma', label: 'Anma / 안마', pattern: /\bAnma\b|안마/i },
  { key: 'entity:ulsan', label: 'Ulsan / 울산', pattern: /\bUlsan\b|울산|반딧불이|\bBandibuli\b|\bFirefly\b/i },
  { key: 'entity:jeju_chuja', label: 'Jeju Chuja / 제주 추자', pattern: /추자|\bChuja\b|제주|\bJeju\b/i },
  { key: 'entity:siemens_gamesa', label: 'Siemens Gamesa', pattern: /Siemens\s+Gamesa/i },
  { key: 'entity:vestas', label: 'Vestas', pattern: /\bVestas\b/i },
  { key: 'entity:ge_vernova', label: 'GE Vernova', pattern: /GE\s+Vernova/i },
  { key: 'entity:mingyang', label: 'Mingyang / 明陽智能', pattern: /\bMingyang\b|\bMing\s+Yang\b|明陽|明阳/i },
  { key: 'entity:goldwind', label: 'Goldwind / 金風科技', pattern: /\bGoldwind\b|金風科技|金风科技/i },
  { key: 'entity:envision', label: 'Envision / 遠景能源', pattern: /Envision\s+Energy|遠景能源|远景能源/i },
  { key: 'entity:shanghai_electric', label: 'Shanghai Electric / 電氣風電', pattern: /Shanghai\s+Electric|上海電氣|上海电气|電氣風電|电气风电/i },
  { key: 'entity:dongfang_electric', label: 'Dongfang Electric / 東方電氣', pattern: /Dongfang\s+Electric|東方電氣|东方电气/i },
  { key: 'entity:windey_sany', label: 'Windey & Sany / 運達·三一', pattern: /\bWindey\b|運達股份|运达股份|Sany\s+Renewable|三一重能/i },
  { key: 'entity:three_gorges', label: 'Three Gorges / 三峽集團', pattern: /Three\s+Gorges|三峽集團|三峡集团|三峽能源|三峡能源/i },
  { key: 'entity:cgn', label: 'CGN / 中廣核', pattern: /\bCGN\b|中廣核|中广核/i },
  { key: 'entity:cn_state_utilities', label: 'SPIC, Huaneng & Longyuan / 國電投·華能·龍源', pattern: /\bSPIC\b|\bHuaneng\b|\bLongyuan\b|國家電投|国家电投|華能|华能|龍源電力|龙源电力|國家能源集團|国家能源集团/i },
  { key: 'entity:nea_china', label: 'NEA China & CWEA / 國家能源局', pattern: /National\s+Energy\s+Administration|國家能源局|国家能源局|\bCWEA\b/i },
  { key: 'entity:cn_provinces', label: 'CN Coastal Hubs / 粵蘇閩瓊魯', pattern: /陽江|阳江|廣東|广东|江蘇|江苏|鹽城|盐城|如東|如东|福建|海南|山東|山东|遼寧|辽宁|廣西|广西|渤海/i },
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
  /^(中央社|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|財經新報|Reccessary|報導者|公視新聞網|公視|太報|民報|中華日報|台灣新生報|商業周刊|東森新聞|壹電視|壹電視新聞|華視|華視新聞網|匯流新聞網|CNEWS|鏡新聞|新頭殼|Newtalk|關鍵評論網|The News Lens|ESG遠見|窩窩|wuowuo|綠色和平|Greenpeace|EE Times Taiwan|Eiger Law|Taiwan Insight|Asia Business Law Journal|理律|InfoLink|PVinsights|天氣風險|WeatherRisk|彰化縣政府|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|Taiwan Business Topics|CommonWealth|CSR@天下|獨立評論|上下游|EnergyOMNI|POXA|T-REC|經濟部能源署|風力發電單一服務窗口|交通部航港局|Offshore Wind|OffshoreWind|Korea Wind Intelligence|WindTAIWAN|reNEWS|Recharge|Windpower Monthly|WindEurope|4C Offshore|GWEC|REVE|Windfair|Windpower Engineering|Windpowernl|CleanTechnica|gCaptain|Splash247|Canary Media|Heatmap News|Utility Dive|T&D World|Energy-Storage\.News|EnergyTrend|環境資訊中心|環境部|天下雜誌|今周刊|數位時代|風傳媒|鏡週刊|財訊|遠見|經理人|經理人月刊|DIGITIMES|鉅亨網|MoneyDJ|ETtoday|TVBS|民視|Windtech|Renewable Energy World|Ocean Energy Resources|Ocean News|Hydro International|Marine Technology|A Word About Wind|FORESIGHT|Power Engineering International|North American Windpower|Subsea World News|Offshore Support Journal|Offshore Wind Journal|Reuters|Bloomberg|BloombergNEF|Nikkei Asia|Financial Times|AP News|Wood Mackenzie|Rystad Energy|S&P Global|Carbon Brief|Energy Monitor|EnergyConnects|OE Digital|Offshore Magazine|Offshore Technology|Power Technology|NS Energy|Energy Voice|Current News|Clean Energy Wire|Euractiv|Riviera|Maritime Executive|MarineLink|ShipUniverse|Lloyd's List|TradeWinds|Seatrade Maritime|E&E News|Inside Climate News|POWER Magazine|RTO Insider|Latitude Media|The New York Times|日本経済新聞|日経|日経xTECH|日刊工業新聞|NHK|朝日新聞|読売新聞|毎日新聞|電気新聞|環境ビジネス|Smart Japan|スマートジャパン|Nikkei|The Japan Times|Japan Times|Kyodo|JWPA|JWEA|Korea Herald|Korea Times|Business Korea|Korea JoongAng Daily|KED Global|Yonhap|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|전자신문|전기신문|투데이에너지|이투뉴스|에너지신문|에너지경제신문|에너지데일리|The Straits Times|The Business Times|BBC|BBC News|CNBC|The Guardian|The Wall Street Journal|Vietnam Investment Review|北极星风力发电网|北極星風力發電網|风芒能源|中国能源报|中國能源報|每日风电|国家能源局|國家能源局|CWEA|澎湃新闻|澎湃新聞|ThePaper\.cn|财联社|財聯社|第一财经|第一財經|Yicai|证券时报|證券時報|中国证券报|中國證券報|界面新闻|界面新聞|新华网|新華網|新华社|新華社|人民网|人民網|财新|Caixin)/i;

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
  let t = title
    .normalize('NFKC')
    .replace(/\s*Read more in the comment section[\s\S]*$/i, '')
    .replace(/\s*作者\s+Investing\.com[\s\S]*$/i, '')
    .replace(/[…]+$/g, '')
    .trim();
  t = t.replace(/^\d{4}\s+[^\s-]+\s*-\s*/, '');
  const parts = t.split(/\s+-\s+|\s*\|\s*/);
  if (parts.length > 1) {
    t = parts[0].trim();
    t = t.replace(/\s+-[^-]*$/, (m) => (m.length < 15 ? '' : m)).trim();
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

export function normalizeHeadlineForMatch(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[øØ]/g, 'o')
    .replace(/[æÆ]/g, 'ae')
    .replace(/[œŒ]/g, 'oe')
    .replace(/ß/g, 'ss')
    .replace(/[łŁ]/g, 'l')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\boersted\b/g, 'orsted')
    .replace(/\bnew\s+jersey\b|\bnj\b/g, 'newjersey')
    .replace(/\bnew\s+york\b|\bny\b/g, 'newyork')
    .replace(/\bu\.?s\.?\b|\bunited\s+states\b/g, 'usa')
    .replace(/\binvestment\s+decisions?\b|\bfids?\b/g, 'fid')
    .replace(/\$?\s*(\d+(?:\.\d+)?)\s*(?:billion|bn|b)\b/g, ' $1b ')
    .replace(/(\d+(?:\.\d+)?)\s*億美元/g, (_m, n) => ` ${Number((Number(n) / 10).toFixed(2))}b `)
    .replace(/\$?\s*(\d+(?:\.\d+)?)\s*(?:million|mn|m)\b/g, ' $1m ')
    .replace(/(\d+(?:\.\d+)?)\s*(?:gigawatts?|gw)\b/g, (_m, n) => ` ${Math.round(Number(n) * 1000)}mw `)
    .replace(/(\d+(?:\.\d+)?)\s*(?:megawatts?|mw)\b/g, ' $1mw ')
    .replace(/\b(?:one|two|three|four|five|six|seven|eight|nine|ten)\b/g, (w) => {
      const map: Record<string, string> = {
        one: '1', two: '2', three: '3', four: '4', five: '5',
        six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
      };
      return map[w] || w;
    });
}

function normalizeText(text: string): string {
  return normalizeHeadlineForMatch(text).replace(/[\s\p{P}\p{S}]+/gu, '');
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
  'by', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'will', 'over', 'from',
  'after', 'into', 'new', 'off', 'other', 'its', 'more', 'all', 'up', 'out',
  'offshore', 'wind', 'farm', 'farms', 'project', 'projects', 'power', 'energy',
  'news', 'report', 'reports', 'deal', 'deals', 'plan', 'plans', 'capacity',
  'development', 'industry', 'sector', 'market', 'global', 'expected', 'amid',
  'takes', 'take', 'set', 'gets', 'get', 'joins', 'leads', 'lead', 'other',
]);

const EN_SYNONYMS: Record<string, string> = {
  wins: 'win', won: 'win', win: 'win',
  secures: 'win', secured: 'win', secure: 'win',
  awarded: 'win', award: 'win', awards: 'win',
  lands: 'win', landed: 'win', land: 'win',
  clinches: 'win', clinch: 'win', contract: 'win', contracts: 'win',
  beats: 'win', beat: 'win', auction: 'auction', tender: 'auction',
  sues: 'lawsuit', sued: 'lawsuit', sue: 'lawsuit',
  lawsuit: 'lawsuit', lawsuits: 'lawsuit', suit: 'lawsuit',
  challenges: 'lawsuit', challenging: 'lawsuit', challenge: 'lawsuit',
  court: 'lawsuit', void: 'lawsuit', block: 'lawsuit', legal: 'lawsuit',
  multistate: 'states', state: 'states', states: 'states',
  administration: 'admin', govt: 'admin', government: 'admin',
  cancellations: 'cancel', cancellation: 'cancel', canceled: 'cancel',
  cancelled: 'cancel', cancel: 'cancel', cancels: 'cancel',
  scrap: 'cancel', scraps: 'cancel', terminate: 'cancel', terminated: 'cancel',
  payout: 'payout', payment: 'payout', payments: 'payout',
  surge: 'rise', surges: 'rise', surging: 'rise',
  rebound: 'rise', rebounds: 'rise', recover: 'rise', recovers: 'rise',
  growth: 'rise', longer: 'long', term: 'term',
  connects: 'connect', connected: 'connect', connect: 'connect',
  commissioning: 'connect', commissioned: 'connect',
  developer: 'develop', develops: 'develop', developing: 'develop', develop: 'develop',
  partner: 'partner', partners: 'partner', partnership: 'partner', team: 'partner', teams: 'partner',
  leases: 'lease', lease: 'lease',
};

const EN_GENERIC_FOR_PAIR = new Set([
  'taiwan', 'korea', 'japan', 'china', 'europe', 'uk', 'usa', 'newyork', 'newjersey',
  'scotland', 'germany', 'norway', 'poland', 'netherlands', 'update', 'updates',
  'today', 'ago', 'weekly', 'roundup', 'latest', 'briefing', 'review', 'outlook',
  'summary', 'states',
]);

function getEnglishTokens(str: string): Set<string> {
  const norm = normalizeHeadlineForMatch(str)
    .replace(/([a-z])(\d)/g, '$1 $2')
    .replace(/(\d)(mw|gw|kw)\b/gi, '$1 $2');
  const rawWords = norm
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^\.+|\.+$/g, ''))
    .filter((w) => (w.length > 1 || /^\d+$/.test(w)) && !EN_STOP_WORDS.has(w));
  const out = new Set<string>();
  for (let i = 0; i < rawWords.length; i++) {
    const w = rawWords[i];
    if (w === 'mw' && i > 0 && /^\d+(?:\.\d+)?$/.test(rawWords[i - 1])) {
      out.delete(rawWords[i - 1]);
      out.add(`${rawWords[i - 1]}mw`);
      continue;
    }
    const mapped = EN_SYNONYMS[w] || w;
    out.add(mapped);
  }
  return out;
}

function getCjkSalientTokens(str: string): Set<string> {
  const norm = normalizeHeadlineForMatch(str);
  const out = new Set<string>();
  for (const m of norm.matchAll(/\b\d+(?:\.\d+)?(?:mw|gw|b|m|%)?\b/g)) {
    if (m[0].length >= 2) out.add(m[0]);
  }
  for (const m of norm.matchAll(/\b[a-z0-9]{2,}\b/g)) {
    if (!EN_STOP_WORDS.has(m[0])) out.add(EN_SYNONYMS[m[0]] || m[0]);
  }
  const cjkWords = norm.match(/[\u4e00-\u9fa5\uac00-\ud7af\u3040-\u30ff]{2,}/g) || [];
  for (const chunk of cjkWords) {
    if (chunk.length <= 4) {
      out.add(chunk);
    } else {
      for (let i = 0; i <= chunk.length - 2; i++) {
        out.add(chunk.slice(i, i + 2));
      }
    }
  }
  return out;
}

export interface StoryAnchors {
  entities: Set<string>;
  projects: Set<string>;
  numbers: Set<string>;
  geos: Set<string>;
  events: Set<string>;
}

const ENTITY_ANCHOR_PATTERNS: [string, RegExp][] = [
  ['orsted', /\b(?:orsted|oersted)\b|沃旭/i],
  ['cip', /\bcip\b|哥本哈根基礎建設|코펜하겐/i],
  ['rwe', /\brwe\b|萊茵/i],
  ['synera', /\bsynera\b|風睿|시네라/i],
  ['dong_fang', /\bdong\s*fang\b|東方風能/i],
  ['vard', /\bvard\b/i],
  ['vestas', /\bvestas\b|維斯塔斯|베스타스/i],
  ['siemens_gamesa', /\bsiemens\s*gamesa\b|西門子歌美颯|지멘스/i],
  ['cadeler', /\bcadeler\b/i],
  ['hanwha_ocean', /\bhanwha\s*ocean\b|한화오션/i],
  ['kepco_enc', /\bkepco\s*e\s*&\s*c\b|한전기술/i],
  ['seobu_kowepo', /\bkowepo\b|korea\s*western\s*power|서부발전/i],
  ['equinor', /\bequinor\b|에퀴노르/i],
  ['iberdrola', /\biberdrola\b/i],
  ['totalenergies', /\btotalenergies\b|道達爾/i],
  ['northland', /\bnorthland\b|北陸能源/i],
  ['shinfox', /\bshinfox\b|森崴/i],
  ['taipower', /\btaipower\b|台電/i],
  ['hd_hyundai', /\bhd\s*hyundai|현대일렉트릭|현대중공업/i],
  ['doosan', /\bdoosan\b|두산에너빌리티/i],
  ['cs_wind', /\bcs\s*wind\b|씨에스윈드/i],
  ['enerdot', /에너닷/i],
  ['trump', /\btrump\b|川普|特朗普/i],
  ['norton_rose', /\bnorton\s*rose\b/i],
];

const PROJECT_ANCHOR_PATTERNS: [string, RegExp][] = [
  ['dadu1', /\bdadu\s*(?:1|no\.?\s*1|one)\b|大肚(?:一號|1號|風場|離岸)?|大度(?:1號|一號)/i],
  ['yeosu_mundo', /\byeosu\b|여수|문도|거문도/i],
  ['ulsan', /\bulsan\b|울산/i],
  ['sinan', /\bsinan\b|신안/i],
  ['jeonnam', /\bjeonnam\b|전남/i],
  ['jeonbuk', /\bjeonbuk\b|전북|서남권/i],
  ['hai_long', /\bhai\s*long\b|海龍/i],
  ['fengmiao', /\bfengmiao\b|渢妙/i],
  ['zeevonk', /\bzeevonk\b/i],
  ['guangdong', /\bguangdong\b|廣東|广东/i],
  ['new_york', /\bnewyork\b|\bnew\s*york\b|紐約/i],
  ['new_jersey', /\bnewjersey\b|\bnew\s*jersey\b|紐澤西/i],
];

const GEO_ANCHOR_PATTERNS: [string, RegExp][] = [
  ['tw', /\btaiwan\b|台灣|臺灣|彰化|大肚|大度|區塊開發|3-3/i],
  ['kr', /\bkorea\b|한국|울산|여수|전남|전북|서부발전|한화오션|한전기술|에너닷/i],
  ['cn', /\bchina\b|(?<!中)中國(?!台灣)|(?<!中)中国(?!台湾)|廣東|广东|陽江|阳江/i],
  ['jp', /\bjapan\b|日本|秋田|新潟/i],
  ['us', /\busa\b|\bnewyork\b|\bnewjersey\b|\btrump\b|美國|紐澤西|紐約|川普/i],
  ['eu', /\beurope\b|\bscotland\b|\bscottish\b|\buk\b|\bbritain\b|\bnetherlands\b|\bdutch\b|\bgermany\b|\bpoland\b|蘇格蘭|荷蘭|歐洲/i],
];

const EVENT_ANCHOR_PATTERNS: [string, RegExp][] = [
  ['win_award', /\b(?:wins?|won|secures?|secured|awards?|awarded|lands?|landed|clinches?|contract)\b|獲配|得標|決標|選商出爐|選商揭曉|選商結果|授權|中選|勝出|獲得.{0,8}風場/i],
  ['lawsuit', /\b(?:sues?|sued|lawsuits?|suits?|challeng(?:e|es|ing)|court|void|block|legal)\b|起訴|訴訟|提告|控告/i],
  ['cancel_payout', /\b(?:cancel(?:s|ed|led|lation|lations)?|scrap(?:s|ped)?|terminat(?:e|es|ed|ing)|payouts?|payments?|leases?)\b|撤銷|買回.{0,6}租賃/i],
  ['fid', /\bfids?\b|投資決定/i],
  ['smr_floating', /\bsmr\b|\bfnpp\b|부유식\s*원전|해양\s*smr/i],
  ['grid_connect', /\bconnect(?:s|ed|ing)?\b|併網|병렬/i],
  ['co_develop', /공동\s*개발|co-?develop/i],
  ['predictive_ai', /예지보전|고장\s*검출/i],
  ['round3_3', /3-3|3\.3|3之3/i],
];

export function extractStoryAnchors(title: string): StoryAnchors {
  const norm = normalizeHeadlineForMatch(title);
  const entities = new Set<string>();
  const projects = new Set<string>();
  const numbers = new Set<string>();
  const geos = new Set<string>();
  const events = new Set<string>();

  for (const [key, re] of ENTITY_ANCHOR_PATTERNS) {
    if (re.test(norm) || re.test(title)) entities.add(key);
  }
  for (const [key, re] of PROJECT_ANCHOR_PATTERNS) {
    if (re.test(norm) || re.test(title)) projects.add(key);
  }
  for (const [key, re] of GEO_ANCHOR_PATTERNS) {
    if (re.test(norm) || re.test(title)) geos.add(key);
  }
  for (const [key, re] of EVENT_ANCHOR_PATTERNS) {
    if (re.test(norm) || re.test(title)) events.add(key);
  }

  for (const m of norm.matchAll(/\b(\d+(?:\.\d+)?mw)\b/g)) {
    numbers.add(`cap:${m[1]}`);
  }
  for (const m of norm.matchAll(/\b(\d+(?:\.\d+)?[bm])\b/g)) {
    numbers.add(`amt:${m[1]}`);
  }
  for (const m of norm.matchAll(/\b(202\d)\b/g)) {
    numbers.add(`yr:${m[1]}`);
  }

  return { entities, projects, numbers, geos, events };
}

function setsOverlap(a: Set<string>, b: Set<string>): number {
  let count = 0;
  for (const v of a) {
    if (b.has(v)) count++;
  }
  return count;
}

export function haveConflictingStoryAnchors(titleA: string, titleB: string): boolean {
  const a = extractStoryAnchors(titleA);
  const b = extractStoryAnchors(titleB);

  if (a.geos.size > 0 && b.geos.size > 0 && setsOverlap(a.geos, b.geos) === 0) {
    return true;
  }

  const capA = [...a.numbers].filter((n) => n.startsWith('cap:'));
  const capB = [...b.numbers].filter((n) => n.startsWith('cap:'));
  if (capA.length > 0 && capB.length > 0 && !capA.some((c) => capB.includes(c))) {
    return true;
  }

  const amtA = [...a.numbers].filter((n) => n.startsWith('amt:'));
  const amtB = [...b.numbers].filter((n) => n.startsWith('amt:'));
  if (amtA.length > 0 && amtB.length > 0 && !amtA.some((c) => amtB.includes(c))) {
    return true;
  }

  // Distinct wind farms/projects within the same country should not merge (e.g. Ulsan vs Yeosu),
  // except US multistate NY/NJ articles referring to the same multistate suit.
  const projA = [...a.projects].filter((p) => p !== 'new_york' && p !== 'new_jersey');
  const projB = [...b.projects].filter((p) => p !== 'new_york' && p !== 'new_jersey');
  if (projA.length > 0 && projB.length > 0 && !projA.some((p) => projB.includes(p))) {
    return true;
  }

  return false;
}

export function areSimilarHeadlines(a: string, b: string): boolean {
  const coreA = extractCoreHeadline(a);
  const coreB = extractCoreHeadline(b);
  if (!coreA || !coreB) return false;

  if (haveConflictingStoryAnchors(coreA, coreB)) {
    return false;
  }

  const anchorA = extractStoryAnchors(coreA);
  const anchorB = extractStoryAnchors(coreB);
  const sharedEntities = setsOverlap(anchorA.entities, anchorB.entities);
  const sharedProjects = setsOverlap(anchorA.projects, anchorB.projects);
  const quantA = new Set([...anchorA.numbers].filter((n) => n.startsWith('cap:') || n.startsWith('amt:')));
  const quantB = new Set([...anchorB.numbers].filter((n) => n.startsWith('cap:') || n.startsWith('amt:')));
  const sharedQuantNumbers = setsOverlap(quantA, quantB);
  const sharedEvents = setsOverlap(anchorA.events, anchorB.events);
  const sharedGeos = setsOverlap(anchorA.geos, anchorB.geos);

  // Strong cross-lingual / paraphrased story match:
  // 1) Same company/project + same capacity/deal figure (e.g. Orsted + 840mw, Seobu + 840mw, RWE/Trump + 1.1b)
  if ((sharedEntities + sharedProjects) >= 1 && sharedQuantNumbers >= 1) {
    return true;
  }
  // 2) Same 2+ named entities/projects + shared event or geo (e.g. KEPCO E&C + Hanwha Ocean + SMR)
  if ((sharedEntities + sharedProjects) >= 2 && (sharedEvents >= 1 || sharedGeos >= 1)) {
    return true;
  }
  // 3) Same named entity + same specific event in same region (e.g. Orsted + Taiwan + win_award; Enerdot + predictive_ai)
  if (sharedEntities >= 1 && sharedEvents >= 1 && (sharedGeos >= 1 || anchorA.geos.size === 0 || anchorB.geos.size === 0)) {
    return true;
  }
  // 4) Same quantitative figure + event in same region (e.g. $1.1B + lawsuit in US)
  if (sharedQuantNumbers >= 1 && sharedEvents >= 1 && sharedGeos >= 1) {
    return true;
  }
  // 5) Same specific 2+ non-trivial events in same region without conflicting named companies
  if (
    sharedEvents >= 2 &&
    sharedGeos >= 1 &&
    !(anchorA.entities.size > 0 && anchorB.entities.size > 0 && sharedEntities === 0)
  ) {
    return true;
  }

  const scriptA = getScriptGroup(coreA);
  const scriptB = getScriptGroup(coreB);
  if (scriptA !== scriptB) return false;

  const normA = normalizeText(coreA);
  const normB = normalizeText(coreB);
  if (!normA || !normB) return false;
  if (normA === normB) return true;

  if (scriptA !== 'en') {
    if (
      normA.length > 8 &&
      normB.length > 8 &&
      (normA.includes(normB) || normB.includes(normA))
    ) {
      return true;
    }
    const setA = getBigrams(coreA);
    const setB = getBigrams(coreB);
    if (setA.size === 0 || setB.size === 0) return false;
    let inter = 0;
    for (const bg of setA) {
      if (setB.has(bg)) inter++;
    }
    const dice = (2 * inter) / (setA.size + setB.size);
    if (dice >= 0.44) return true;

    if (dice >= 0.28) {
      const tokA = getCjkSalientTokens(coreA);
      const tokB = getCjkSalientTokens(coreB);
      if (setsOverlap(tokA, tokB) >= 2) return true;
    }
    return false;
  } else {
    const tokA = getEnglishTokens(coreA);
    const tokB = getEnglishTokens(coreB);
    if (tokA.size < 2 || tokB.size < 2) return false;
    let inter = 0;
    let specificInter = 0;
    for (const t of tokA) {
      if (tokB.has(t)) {
        inter++;
        if (!EN_GENERIC_FOR_PAIR.has(t)) specificInter++;
      }
    }
    const jaccard = inter / (tokA.size + tokB.size - inter);
    const overlap = inter / Math.min(tokA.size, tokB.size);
    return (
      specificInter >= 2 &&
      ((jaccard >= 0.36 && inter >= 3) ||
        (jaccard >= 0.5 && inter >= 2) ||
        (overlap >= 0.65 && inter >= 3))
    );
  }
}

export function getHeadlineMatchIndexKeys(title: string): string[] {
  const core = extractCoreHeadline(title);
  if (!core) return [];
  const keys = new Set<string>();
  const anchors = extractStoryAnchors(core);
  for (const e of anchors.entities) keys.add(`e:${e}`);
  for (const p of anchors.projects) keys.add(`p:${p}`);
  for (const n of anchors.numbers) {
    if (n.startsWith('cap:') || n.startsWith('amt:')) keys.add(`n:${n}`);
  }
  const script = getScriptGroup(core);
  if (script === 'en') {
    for (const tok of getEnglishTokens(core)) {
      keys.add(`t:${tok}`);
    }
  } else {
    for (const bg of getBigrams(core)) {
      keys.add(`c:${bg}`);
    }
  }
  return Array.from(keys);
}

export const BLOCKED_PRC_SOURCES =
  /大公文匯|香港商報|香港商报|文匯報|大公報|新華|新华|人民網|人民网|環球網|环球网|央視|央视|澎湃|ThePaper\.cn|觀察者|观察者|中評社|香港01|東方財富|东方财富|新浪|搜狐|網易|网易|騰訊|腾讯|鷹眼觀察|財聯社|财联社|證券時報|证券时报|每日經濟新聞|每日经济新闻|第一財經|第一财经|界面新聞|界面新闻|智通財經|智通财经|格隆匯|格隆汇|北极星风力发电网|北極星風力發電網|风芒能源|中国能源报|中國能源報|每日风电/i;

export const HK_OUTLET_SOURCES =
  /經濟通|etnet|信報|星島|明報/i;

export const PRC_ONLY_TERMS =
  /海上風電|海上风电|中廣核|中广核|三峽集團|三峡集团|三峽能源|三峡能源|國家電投|国家电投|華能|华能|大唐|華電|华电|國家能源集團|国家能源集团|龍源電力|龙源电力|明陽智能|明阳智能|金風科技|金风科技|遠景能源|远景能源|東方電氣|东方电气|運達股份|运达股份|上海電氣|上海电气|電氣風電|电气风电|三一重能|十四五|十五五|深圳|廣東|广东|江蘇|江苏|陽江|阳江|揭陽|揭阳|海南|遼寧|辽宁|廣西|广西|寧波|宁波|鹽城|盐城|如東|如东|珠海|汕頭|汕头|湛江|青島|青岛|大連|大连|渤海|東海風電|东海风电|(?:^|[\s/／：「(（！!，,、。|｜])陸(?:離岸|海上?風)/i;

export const TW_STRONG_ENTITIES =
  /海龍|\bHai\s+Long\b|渢妙|\bFengmiao(?:\s*[23])?\b|海洋風電|\bFormosa\s*[1-6]\b|海能|允能|\bYunneng\b|雲林離岸|雲林風場|\bYunlin\s+offshore\b|彰芳|西島|大彰化|Greater\s+Changhua|Changhua\s+offshore|(?<![其心中集])中能(?!(?:源|夠|力|見))|中能風場|中能離岸|\bZhong\s*Neng\b|台電二期|海盛|又德|\bYoude\b|北能|海鼎|海峽風場|海峽離岸|海峽[一二12]號|\bHai\s*Xia\b|竹風風場|竹風離岸|竹風電力|\bChu[\s-]*Feng\b|玉山風場|玉山離岸|\bYushan\s+(?:offshore|wind)\b|大肚風場|大肚離岸|大肚一號|\bDadu\s+(?:offshore|wind|No\.?\s*1|1)\b|蔚藍海彰化|蔚藍海風電|蔚藍海風場|蔚藍海離岸|海廣|海碩|環洋|TOWIA|台灣離岸風電產業協會|台亞風能|\bTaiya\b|風睿(?:能源)?|富崴能源|台灣智慧電能|台智電|\bTSEE\b|國泰人壽|\bCathay\s+Life\b|能源署|產發署|經濟部|航港局|海保署|漁業署|環境部|標檢局|憑證中心|\bT-REC\b|台電|\bTaipower\b|金屬中心|\bMIRDC\b|台灣風能訓練|風訓中心|\bTIWTC\b|高科大|\bNKUST\b|區塊開發|Round\s*3\.[1-5]|R3\.[1-5]|區塊\s*3-[1-5]|3之[3-5]|容量分配結果|(?:離岸風|風電|能源|2039).{0,8}遠景(?!能源)|國產化|鬆綁國產化|彈性國產化|躉購|迴避成本|融保|國家融資保證(?:機制|中心)?|小額綠電|餘電收購|世紀鋼|世紀風電|世紀能源|Century\s+Wind|Century\s+Energy|台船|\bCSBC\b|森崴|\bShinfox\b|永冠|Yeong\s+Guan|東方風能|Dong\s+Fang|Orient\s+Wind\s+Power|Orient\s+Adventurer|嘉時航運|MP\s+Wind\s+Archer|上緯|\bSwancor\b|興達海基|天力|金豐|東元|中興電|士林電機|華新麗華|華新卡萊威|華新海纜|台積電|\bTSMC\b|華城|亞力電機|大亞|華新|兆豐|中鋼|星能|雲豹能源|歐洲商會|\bECCT\b|賴建信|\bPOXA\b|EnergyOMNI|綠電轉供|綠電交易|企業購電/i;

export const TW_PLACE_ENTITIES =
  /台中港|臺中港|台北港|臺北港|興達港|高雄港|安平港|馬公港|彰化|苗栗|雲林|澎湖|嘉義|大南科/i;

export const TW_GEO = /台灣|臺灣|\bTaiwan\b|中華民國/i;

export const TW_PUBLISHER =
  /^(?:中央社|中央通訊社|CNA|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|財經新報|Reccessary|報導者|報導者 The Reporter|公視新聞網|公視新聞網 PTS|公視|太報|民報|中華日報|台灣新生報|商業周刊|商周|東森新聞|EBC|壹電視|壹電視新聞|華視|華視新聞網|匯流新聞網|CNEWS|鏡新聞|新頭殼|Newtalk|TNL|The News Lens|關鍵評論網|ESG遠見|窩窩|wuowuo|綠色和平|Greenpeace|EE Times Taiwan|Eiger Law|Taiwan Insight|Asia Business Law Journal|理律|天氣風險|WeatherRisk|彰化縣政府|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|TaiwanPlus News|Taiwan Business Topics|CommonWealth|CommonWealth Magazine|天下雜誌|CSR@天下|獨立評論|上下游|News&Market|上下游 News & Market|EnergyOMNI|EnergyOMNI 全能源|POXA|POXA Energy|T-REC|T-REC 憑證中心|經濟部能源署|風力發電單一服務窗口|交通部航港局|優分析|UAnalyze|EnergyTrend|環境資訊中心|環境部|今周刊|數位時代|風傳媒|鏡週刊|三立新聞網|三立|SETN|ETtoday|ETtoday 財經|ETtoday新聞雲|TVBS|TVBS新聞網|民視|民視新聞|民視新聞網|鉅亨網|Anue|Anue鉅亨|財訊|遠見|遠見雜誌|經理人|經理人月刊|Inside|Inside 硬塞的網路趨勢觀點|DIGITIMES|中時新聞網|UDN|UDN 聯合新聞網|聯合新聞網|NOWnews|NOWnews 今日新聞|人間福報|商傳媒|壹蘋|壹蘋新聞網|MoneyDJ|MoneyDJ理財網|中國時報|中時|旺得富|Rti|中央廣播電臺|BigGo|聚財網|CMoney|WindTAIWAN|WIND ENERGY ASIA|能源報導|蕃新聞|Yam News|yam|Yahoo 奇摩股市|Yahoo!奇摩股市|Yahoo奇摩股市|Yahoo!奇摩新聞|Yahoo奇摩新聞|LINE TODAY)$/i;

const TW_OFFICIAL_DEDICATED_PUBLISHER =
  /^(?:經濟部能源署|風力發電單一服務窗口|交通部航港局|T-REC 憑證中心|POXA Energy)$/i;

export const FOREIGN_GEO =
  /中國|中国|大陸|大陆|廣東|广东|江蘇|江苏|浙江|福建|山東|山东|陽江|阳江|揭陽|揭阳|深圳|海南|遼寧|辽宁|廣西|广西|香港|澳門|美國|美国|加拿大|紐澤西|德州|加州|維吉尼亞|川普|新英格蘭|麻州|紐約|英國|英国|蘇格蘭|愛爾蘭|北海|波蘭|波羅的海|德國|荷蘭|丹麥|法國|挪威|瑞典|芬蘭|比利時|西班牙|葡萄牙|義大利|歐洲|歐盟|巴西|哥倫比亞|日本|韓國|南韓|北韓|朝鮮|伊朗|俄羅斯|烏克蘭|以色列|越南|菲律賓|澳洲|新加坡|印度|紐西蘭|1分鐘看世界|(?:^|[\s/／：「(（！!，,、。|｜])陸(?:離岸|海上?風)|United\s+States|\bU\.S\.?\b|\bUS\b|\bCanada\b|\bOntario\b|\bNova\s+Scotia\b|New\s+Jersey|\bNJ\b|New\s+England|Massachusetts|New\s+York|\bNY\b|Virginia|Maryland|Texas|California|Louisiana|Maine|Trump|\bU\.K\.?\b|\bUK\b|Britain|North\s+Sea|English\s+Channel|Celtic\s+Sea|Irish\s+Sea|Europe|Germany|Denmark|Ireland|Poland|Baltic|Norway|Sweden|Finland|Belgium|Netherlands|Dutch|France|Spain|Portugal|Italy|Brazil|Colombia|Gennaker|OranjeWind|IJmuiden\s+Ver|Nederwiek|Borssele|Hollandse\s+Kust|Hornsea|Dogger\s+Bank|East\s+Anglia|Moray\s+(?:East|West)|Inch\s+Cape|Berwick\s+Bank|Seagreen|He\s+Dreiht|Nordlicht|Baltic\s+Power|Sørlige\s+Nordsjø|Utsira\s+Nord|Empire\s+Wind|Vineyard\s+Wind|Revolution\s+Wind|Coastal\s+Virginia|South\s+Fork|Gippsland|Star\s+of\s+the\s+South|Bandibuli|Sinan|Anma|Ulsan|South\s+Korea|North\s+Korea|Iran|Russia|Ukraine|Israel|Australia|Philippines|Singapore|Japan|Korea|Vietnam|China|Guangdong|Scotland/i;

export interface RegionalScoringOptions {
  strongGatePassed?: boolean;
  energySystemMatched?: boolean;
  publisherRegion?: 'taiwan' | 'china' | 'japan' | 'korea' | 'apac' | 'global' | 'mixed';
}

export function evaluateTaiwanEnergySystemGate(article: {
  title: string;
  source: string;
  summary: string;
}): boolean {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return false;
  if (HK_OUTLET_SOURCES.test(article.source)) return false;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !TW_GEO.test(coreText) &&
    !TW_STRONG_ENTITIES.test(coreText) &&
    !TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreText)
  ) {
    return false;
  }

  if (!TAIWAN_ENERGY_SYSTEM_KEYWORDS.test(coreText)) {
    return false;
  }

  const hasTaiwanSignal =
    TW_GEO.test(coreText) ||
    TW_STRONG_ENTITIES.test(coreText) ||
    TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreText);
  if (!hasTaiwanSignal) {
    return false;
  }

  if (FOREIGN_GEO.test(coreTitle) && !TW_GEO.test(coreTitle) && !TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreTitle)) {
    return false;
  }

  return true;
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
  const energySystemMatched = options.energySystemMatched ?? false;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !TW_GEO.test(coreText) &&
    !TW_STRONG_ENTITIES.test(coreText) &&
    !(energySystemMatched && TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreText)) &&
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
    (energySystemMatched && TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreText)) ||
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
    if (TW_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim())) {
      score += 2;
    } else if ((strongGatePassed || energySystemMatched) && !FOREIGN_GEO.test(coreText)) {
      score += 2;
    } else {
      score += 1;
    }
  }

  const hasTwInTitle =
    TW_STRONG_ENTITIES.test(coreTitle) ||
    (energySystemMatched && TAIWAN_ENERGY_SYSTEM_ENTITIES.test(coreTitle)) ||
    (strongGatePassed && TW_PLACE_ENTITIES.test(coreTitle)) ||
    TW_GEO.test(coreTitle);
  if (FOREIGN_GEO.test(coreTitle) && !hasTwInTitle) {
    score -= 4;
    score = Math.min(score, 1);
  }

  return score;
}

export const CN_STRONG_ENTITIES =
  /中廣核|中广核|三峽集團|三峡集团|三峽能源|三峡能源|國家電投|国家电投|華能|华能|大唐|華電|华电|國家能源集團|国家能源集团|龍源電力|龙源电力|中國能建|中国能建|中國電建|中国电建|中國海油|中国海油|中國交建|中国交建|中船海裝|海裝風電|明陽智能|明阳智能|\bMingyang\b|\bMing\s+Yang\b|金風科技|金风科技|\bGoldwind\b|遠景能源|远景能源|Envision\s+Energy|東方電氣|东方电气|Dongfang\s+Electric|運達股份|运达股份|\bWindey\b|上海電氣|上海电气|電氣風電|电气风电|Shanghai\s+Electric|三一重能|Sany\s+Renewable|國家能源局|国家能源局|\bCWEA\b|中国可再生能源学会风能专业委员会|Three\s+Gorges|\bCGN\b|\bSPIC\b|\bHuaneng\b|\bLongyuan\b|\bCNOOC\b|海上風電|海上风电|漂浮式风电|深远海风电|十四五|十五五|競配|竞配|深遠海|深远海/i;

export const CN_PLACE_ENTITIES =
  /陽江|阳江|揭陽|揭阳|汕頭|汕头|湛江|珠海|深圳|廣東|广东|鹽城|盐城|如東|如东|南通|連雲港|连云港|江蘇|江苏|寧波|宁波|溫州|温州|舟山|浙江|福建|漳州|平潭|莆田|福清|海南|儋州|東方|万宁|萬寧|山東|山东|青島|青岛|煙台|烟台|威海|乳山|遼寧|辽宁|大連|大连|營口|营口|廣西|广西|防城港|欽州|钦州|北海|渤海|東海風電|东海风电|\bYangjiang\b|\bGuangdong\b|\bJiangsu\b|\bYancheng\b|\bRudong\b|\bFujian\b|\bZhejiang\b|\bShandong\b|\bHainan\b|\bLiaoning\b|\bGuangxi\b|\bQingdao\b|\bDalian\b|\bZhuhai\b|\bShantou\b|\bZhanjiang\b|\bBohai\b/i;

export const CN_GEO = /中國|中国|大陸|大陆|內地|内地|全國|全国|\bChina\b|\bChinese\b|\bPRC\b/i;

export const CN_PUBLISHER =
  /^(?:新華網|新华网|新華社|新华社|人民網|人民网|央視|央视|澎湃|澎湃新聞|澎湃新闻|ThePaper\.cn|觀察者|观察者网|財聯社|财联社|證券時報|证券时报|中國證券報|中国证券报|每日經濟新聞|每日经济新闻|第一財經|第一财经|Yicai|界面新聞|界面新闻|智通財經|智通财经|格隆匯|格隆汇|財新|财新|Caixin|北極星風力發電網|北极星风力发电网|北極星電力網|北极星电力网|風芒能源|风芒能源|中國能源報|中国能源报|每日風電|每日风电|國家能源局|国家能源局|CWEA|China Wind News|国际能源网|东方财富|新浪财经|搜狐|网易|腾讯|大公文匯|香港商報|香港商报|文匯報|大公報)$/i;

const CN_OFFICIAL_DEDICATED_PUBLISHER =
  /^(?:國家能源局|国家能源局|CWEA|北極星風力發電網|北极星风力发电网|風芒能源|风芒能源|中國能源報|中国能源报|每日風電|每日风电|China Wind News)$/i;

const FOREIGN_FOR_CN =
  /台灣|臺灣|\bTaiwan\b|日本|\bJapan\b|韓國|南韓|South\s+Korea|\bKorea\b|美國|美国|United\s+States|\bU\.S\.?\b|\bUS\b|New\s+York|\bNY\b|New\s+Jersey|\bNJ\b|Trump|英國|英国|\bBritain\b|\bUK\b|蘇格蘭|苏格兰|愛爾蘭|爱尔兰|北海|North\s+Sea|波蘭|波兰|波羅的海|德國|德国|荷蘭|荷兰|丹麥|丹麦|法國|法国|挪威|比利時|比利时|歐洲|欧洲|歐盟|欧盟|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bPoland\b|\bNetherlands\b|OranjeWind|Hornsea|Dogger\s+Bank|\bFrance\b|\bVietnam\b|越南|\bAustralia\b|澳洲|澳大利亞|澳大利亚|\bPhilippines\b|菲律賓|菲律宾|\bSingapore\b|新加坡|\bIndia\b|印度/i;

export const CN_ENERGY_SYSTEM_KEYWORDS =
  /全國碳市場|全国碳市场|碳市場|碳市场|碳排放權|碳排放权|碳交易|CCER|綠電|绿电|綠證|绿证|綠色電力證書|绿色电力证书|電力市場|电力市场|電力現貨|电力现货|電力交易|电力交易|特高壓|特高压|柔直|柔性直流|新型儲能|新型储能|抽水蓄能|構網型儲能|构网型储能|煤電轉型|煤电转型|火電靈活性|火电灵活性|電力供需|电力供需|電網消納|电网消纳|新能源消納|新能源消纳|能源法|雙碳|双碳|碳達峰|碳达峰|碳中和|綠氫|绿氢|綠氨|绿氨|綠色甲醇|绿色甲醇|\bCCUS\b|\bCCS\b(?!\s*(?:style|sheet|grid|flexbox|html))|碳捕集|碳封存|碳捕捉|算力中心|數據中心.{0,8}用電|数据中心.{0,8}用电|用電成長|用电增长|power\s+market|power\s+grid|curtailment|energy\s+storage|\bUHV\b|carbon\s+(?:market|trading|pricing)|green\s+(?:certificate|power|hydrogen|ammonia)/i;

export const CN_ENERGY_SYSTEM_ENTITIES =
  /國家能源局|国家能源局|國家發改委|国家发改委|發改委|发改委|生態環境部|生态环境部|國家電網|国家电网|南方電網|南方电网|\bState\s+Grid\b|\bCSG\b|三峽集團|三峡集团|三峽能源|三峡能源|中廣核|中广核|國家電投|国家电投|華能|华能|大唐|華電|华电|國家能源集團|国家能源集团|龍源電力|龙源电力|\bNEA\b/i;

export function evaluateChinaEnergySystemGate(article: {
  title: string;
  source: string;
  summary: string;
}): boolean {
  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (!CN_ENERGY_SYSTEM_KEYWORDS.test(coreText)) {
    return false;
  }

  const hasChinaSignal =
    CN_GEO.test(coreText) ||
    CN_STRONG_ENTITIES.test(coreText) ||
    CN_ENERGY_SYSTEM_ENTITIES.test(coreText) ||
    CN_PLACE_ENTITIES.test(coreText);
  if (!hasChinaSignal) {
    return false;
  }

  if (
    FOREIGN_FOR_CN.test(coreTitle) &&
    !CN_GEO.test(coreTitle) &&
    !CN_STRONG_ENTITIES.test(coreTitle) &&
    !CN_ENERGY_SYSTEM_ENTITIES.test(coreTitle)
  ) {
    return false;
  }

  return true;
}

export function scoreChinaRelevance(
  article: {
    title: string;
    source: string;
    summary: string;
  },
  options: RegionalScoringOptions = {}
): number {
  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;
  const strongGatePassed = options.strongGatePassed ?? WIND_STRONG.test(coreText);
  const energySystemMatched = options.energySystemMatched ?? false;

  let score = 0;

  if (
    CN_STRONG_ENTITIES.test(coreText) ||
    (energySystemMatched && CN_ENERGY_SYSTEM_ENTITIES.test(coreText)) ||
    (strongGatePassed && CN_PLACE_ENTITIES.test(coreText))
  ) {
    score += 3;
  }
  if (CN_GEO.test(coreText)) score += 2;

  const isCnPublisher =
    options.publisherRegion === 'china' ||
    ((options.publisherRegion === undefined || options.publisherRegion === 'mixed') &&
      CN_PUBLISHER.test(article.source.trim()));
  if (isCnPublisher) {
    if (CN_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim())) {
      score += 2;
    } else if ((strongGatePassed || energySystemMatched) && !FOREIGN_FOR_CN.test(coreText)) {
      score += 2;
    } else {
      score += 1;
    }
  }

  const hasCnInTitle =
    CN_STRONG_ENTITIES.test(coreTitle) ||
    (energySystemMatched && CN_ENERGY_SYSTEM_ENTITIES.test(coreTitle)) ||
    (strongGatePassed && CN_PLACE_ENTITIES.test(coreTitle)) ||
    CN_GEO.test(coreTitle);
  if (FOREIGN_FOR_CN.test(coreTitle) && !hasCnInTitle) {
    score -= 4;
    score = Math.min(score, 1);
  }

  return score;
}

export const JP_STRONG_ENTITIES =
  /経産省|経済産業省|再エネ海域利用法|海域利用法改正|促進区域|有望区域|\bFLOWRA\b|浮体式洋上風力技術研究組合|セントラル方式|GI基金|グリーンイノベーション基金|\bJOGMEC\b|\bNEDO\b|排他的経済水域|東京電力|東電|関西電力|東北電力|九州電力|電源開発|\bTEPCO\b|\bJERA\b|レノバ|\bRenova\b|三菱商事|丸紅|住友商事|\bENEOS\b|グリーンパワーインベストメント|商船三井|日本郵船|五洋建設|Penta-Ocean|清水建設|\bMETI\b|\bJ-POWER\b|\bJWPA\b|日本風力発電協会/i;

export const JP_PLACE_ENTITIES =
  /秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|男鹿|潟上|八峰|江島|西海|檜山|松前|遊佐|いすみ|響灘|北九州|\bAkita\b|\bNoshiro\b|\bYurihonjo\b|\bChoshi\b|\bIshikari\b|\bGoto\b|\bMurakami\b|\bTainai\b|\bSaikai\b|\bOga\b|\bHappo\b|Hibikinada|Kitakyushu/i;

export const JP_GEO =
  /日本|秋田|北海道|長崎|千葉|新潟|青森|山形|福岡|佐賀|茨城|東京|北九州|\bJapan\b|\bJapanese\b/i;

export const JP_PUBLISHER =
  /^(?:日本経済新聞|日経|日経電子版|日経xTECH|日経クロステック|日刊工業新聞|Newswitch|ニュースイッチ|NHK|NHK News|NHK NEWS WEB|朝日新聞|朝日新聞デジタル|読売新聞|毎日新聞|産経新聞|産経|時事通信|共同通信|電気新聞|環境ビジネス|環境ビジネスオンライン|Smart Japan|スマートジャパン|SOLAR JOURNAL|MONOist|The Japan Times|Japan Times|Kyodo|Kyodo News|Renewable Energy Institute|JWPA|日本風力発電協会|Yahoo!ニュース|秋田朝日放送|エネルギーフォーラム)$/i;

const JP_OFFICIAL_DEDICATED_PUBLISHER = /^(?:JWPA|日本風力発電協会)$/i;

const FOREIGN_FOR_JP =
  /台湾|臺灣|\bTaiwan\b|中国|大陸|\bChina\b|韓国|南韓|South\s+Korea|\bKorea\b|チェコ|\bCzech\b|米国|アメリカ|United\s+States|\bU\.S\.?\b|\bUS\b|New\s+York|\bNY\b|New\s+Jersey|\bNJ\b|Trump|英国|イギリス|\bUK\b|\bBritain\b|スコットランド|ポーランド|ドイツ|デンマーク|ノルウェー|オランダ|フランス|ベルギー|欧州|North\s+Sea|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bPoland\b|\bNetherlands\b|OranjeWind|Hornsea|Dogger\s+Bank|\bVietnam\b|ベトナム|\bAustralia\b|オーストラリア|\bPhilippines\b|フィリピン|\bSingapore\b|シンガポール/i;

export const JP_ENERGY_SYSTEM_KEYWORDS =
  /\bGX-?ETS\b|GXリーグ|GX推進法|GX経済移行債|カーボンプライシング|排出量取引|炭素税|\bCBAM\b|carbon\s+(?:pricing|tax|leakage)|emissions\s+trading|水素基本戦略|アンモニア混焼|水素混焼|グリーン水素|ブルー水素|クリーン水素|\bCCUS\b|\bCCS\b(?!\s*(?:style|sheet|grid|flexbox|html))|CCS回収|二酸化炭素.{0,8}(?:回収|貯留)|carbon\s+capture|carbon\s+storage|clean\s+hydrogen|green\s+hydrogen|ammonia\s+co-?firing|長期脱炭素電源オークション|第[67]次エネルギー基本計画|エネルギー基本計画|電力広域的運営推進機関|\bOCCTO\b|系統増強|連系線|蓄電池|大型蓄電池|系統用蓄電池|\bBESS\b|再エネ主力電源化|出力制御|ワット・ビット連携|データセンター.{0,10}電力|電力需要|電気料金|再エネ賦課金|原発再稼働|ペロブスカイト|太陽光発電|メガソーラー|地熱発電|power\s+grid|grid\s+expansion|data\s+center\s+power|energy\s+mix|perovskite|solar\s+pv|geothermal/i;

export const JP_ENERGY_SYSTEM_ENTITIES =
  /経産省|経済産業省|資源エネルギー庁|環境省|\bMETI\b|\bOCCTO\b|\bNEDO\b|\bJOGMEC\b|東京電力|東電|関西電力|中部電力|東北電力|九州電力|北海道電力|中国電力|四国電力|北陸電力|電源開発|\bTEPCO\b|\bJERA\b|\bJ-POWER\b/i;

export function evaluateJapanEnergySystemGate(article: {
  title: string;
  source: string;
  summary: string;
}): boolean {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return false;
  if (HK_OUTLET_SOURCES.test(article.source)) return false;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !JP_GEO.test(coreText) &&
    !JP_STRONG_ENTITIES.test(coreText) &&
    !JP_ENERGY_SYSTEM_ENTITIES.test(coreText)
  ) {
    return false;
  }

  if (!JP_ENERGY_SYSTEM_KEYWORDS.test(coreText)) {
    return false;
  }

  const hasJapanSignal =
    JP_GEO.test(coreText) ||
    JP_STRONG_ENTITIES.test(coreText) ||
    JP_ENERGY_SYSTEM_ENTITIES.test(coreText);
  if (!hasJapanSignal) {
    return false;
  }

  if (
    FOREIGN_FOR_JP.test(coreTitle) &&
    !JP_GEO.test(coreTitle) &&
    !JP_STRONG_ENTITIES.test(coreTitle) &&
    !JP_ENERGY_SYSTEM_ENTITIES.test(coreTitle)
  ) {
    return false;
  }

  return true;
}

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
  const energySystemMatched = options.energySystemMatched ?? false;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !JP_GEO.test(coreText) &&
    !JP_STRONG_ENTITIES.test(coreText) &&
    !(energySystemMatched && JP_ENERGY_SYSTEM_ENTITIES.test(coreText)) &&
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
    (energySystemMatched && JP_ENERGY_SYSTEM_ENTITIES.test(coreText)) ||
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
    if (JP_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim())) {
      score += 2;
    } else if ((strongGatePassed || energySystemMatched) && !FOREIGN_FOR_JP.test(coreText)) {
      score += 2;
    } else {
      score += 1;
    }
  }

  const hasJpInTitle =
    JP_STRONG_ENTITIES.test(coreTitle) ||
    (energySystemMatched && JP_ENERGY_SYSTEM_ENTITIES.test(coreTitle)) ||
    (strongGatePassed && JP_PLACE_ENTITIES.test(coreTitle)) ||
    JP_GEO.test(coreTitle);
  if (FOREIGN_FOR_JP.test(coreTitle) && !hasJpInTitle) {
    score -= 4;
    score = Math.min(score, 1);
  }

  return score;
}

export const KR_STRONG_ENTITIES =
  /반딧불이|귀신고래|해울이|전남해상풍력|Jeonnam\s+Offshore\s+Wind|낙월|\bNakwol\b|해송|\bHaesong\b|두산에너빌리티|한전|한국전력|한화오션|SK에코플랜트|SK이터닉스|SK오션플랜트|SK\s*Oceanplant|GS엔텍|GS\s*Entec|LS전선|LS\s*Cable|LS마린솔루션|LS\s*Marine\s+Solution|씨에스윈드|세아윈드|산업통상자원부|산업부|기후에너지환경부|\bMCEE\b|해상풍력\s*특별법|해상풍력발전추진단|공공주도|집적화단지|계획입지|\bBandibuli\b|\bFirefly\b|\bHaewuli\b|\bKEPCO\b|\bDoosan\b|Hanwha\s+Ocean|CS\s+Wind|SeAH\s+Wind|\bMOTIE\b|Korea\s+Wind/i;

export const KR_PLACE_ENTITIES =
  /신안|안마|울산|전남|태안|보령|영광|완도|여수|군산|인천|고창|부안|추자|제주|\bSinan\b|\bShinan\b|\bAnma\b|\bJeonnam\b|\bUlsan\b|\bBoryeong\b|\bHaeundae\b|\bChuja\b|\bJeju\b/i;

export const KR_GEO =
  /한국|대한민국|국내|\bKorea\b|South\s+Korea|\bKorean\b/i;

export const KR_PUBLISHER =
  /^(?:Korea Wind Intelligence|Korea Herald|The Korea Herald|Korea Times|The Korea Times|Business Korea|BusinessKorea|Yonhap|Yonhap News Agency|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|조선일보|중앙일보|동아일보|전자신문|전기신문|Electric Times|투데이에너지|Today Energy|이투뉴스|E2 News|에너지신문|Energy News|에너지경제신문|에너지데일리|비즈니스포스트|뉴시스|뉴스토마토|쿠키뉴스)$/i;

const KR_OFFICIAL_DEDICATED_PUBLISHER = /^(?:Korea Wind Intelligence)$/i;

const FOREIGN_FOR_KR =
  /대만|台灣|臺灣|\bTaiwan\b|일본|日本|\bJapan\b|중국|中國|大陸|\bChina\b|체코|\bCzech\b|미국|美國|United\s+States|\bU\.S\.?\b|\bUS\b|New\s+York|\bNY\b|New\s+Jersey|\bNJ\b|Trump|영국|英國|\bUK\b|\bBritain\b|폴란드|독일|덴마크|노르웨이|네덜란드|프랑스|유럽|North\s+Sea|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bNetherlands\b|OranjeWind|Hornsea|Dogger\s+Bank|\bVietnam\b|베트남|\bAustralia\b|호주|\bPhilippines\b|필리핀|\bSingapore\b|싱가포르/i;

export const KR_ENERGY_SYSTEM_KEYWORDS =
  /\bK-?ETS\b|배출권거래제|탄소국경조정제도|\bCBAM\b|온실가스\s*감축|탄소중립|carbon\s+(?:pricing|leakage)|emissions\s+trading|\bCHPS\b|청정수소|그린수소|블루수소|수소발전|암모니아\s*혼소|탄소포집|\bCCUS\b|\bCCS\b(?!\s*(?:style|sheet|grid|flexbox|html))|carbon\s+capture|clean\s+hydrogen|ammonia\s+co-?firing|전력수급기본계획|전기본|전력망|송전망|계통연계|계통포화|출력제어|에너지저장장치|\bESS\b|\bBESS\b|전력시장|전력거래소|\bKPX\b|전기요금|차세대\s*원전|\bSMR\b|재생에너지|태양광|페로브스카이트|지열|데이터센터\s*전력|power\s+grid|curtailment|electricity\s+tariff|energy\s+mix|solar\s+pv/i;

export const KR_ENERGY_SYSTEM_ENTITIES =
  /산업통상자원부|산업부|기후에너지환경부|\bMCEE\b|환경부|한국전력|한전|전력거래소|\bKPX\b|한국가스공사|\bKOGAS\b|한국에너지공단|\bKEA\b|\bMOTIE\b|\bKEPCO\b|한전KPS|포스코|현대제철|삼성전자|SK하이닉스/i;

export function evaluateKoreaEnergySystemGate(article: {
  title: string;
  source: string;
  summary: string;
}): boolean {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return false;
  if (HK_OUTLET_SOURCES.test(article.source)) return false;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !KR_GEO.test(coreText) &&
    !KR_STRONG_ENTITIES.test(coreText) &&
    !KR_ENERGY_SYSTEM_ENTITIES.test(coreText)
  ) {
    return false;
  }

  if (!KR_ENERGY_SYSTEM_KEYWORDS.test(coreText)) {
    return false;
  }

  const hasKoreaSignal =
    KR_GEO.test(coreText) ||
    KR_STRONG_ENTITIES.test(coreText) ||
    KR_ENERGY_SYSTEM_ENTITIES.test(coreText);
  if (!hasKoreaSignal) {
    return false;
  }

  if (
    FOREIGN_FOR_KR.test(coreTitle) &&
    !KR_GEO.test(coreTitle) &&
    !KR_STRONG_ENTITIES.test(coreTitle) &&
    !KR_ENERGY_SYSTEM_ENTITIES.test(coreTitle)
  ) {
    return false;
  }

  return true;
}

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
  const energySystemMatched = options.energySystemMatched ?? false;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !KR_GEO.test(coreText) &&
    !KR_STRONG_ENTITIES.test(coreText) &&
    !(energySystemMatched && KR_ENERGY_SYSTEM_ENTITIES.test(coreText)) &&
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
    (energySystemMatched && KR_ENERGY_SYSTEM_ENTITIES.test(coreText)) ||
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
    if (KR_OFFICIAL_DEDICATED_PUBLISHER.test(article.source.trim())) {
      score += 2;
    } else if ((strongGatePassed || energySystemMatched) && !FOREIGN_FOR_KR.test(coreText)) {
      score += 2;
    } else {
      score += 1;
    }
  }

  const hasKrInTitle =
    KR_STRONG_ENTITIES.test(coreTitle) ||
    (energySystemMatched && KR_ENERGY_SYSTEM_ENTITIES.test(coreTitle)) ||
    (strongGatePassed && KR_PLACE_ENTITIES.test(coreTitle)) ||
    KR_GEO.test(coreTitle);
  if (FOREIGN_FOR_KR.test(coreTitle) && !hasKrInTitle) {
    score -= 4;
    score = Math.min(score, 1);
  }

  return score;
}

export const APAC_STRONG_ENTITIES =
  /Star\s+of\s+the\s+South|\bGippsland\b|Bass\s+Offshore|Southern\s+Ocean\s+Offshore|Blue\s+Mackerel|Illawarra\s+offshore|Hunter\s+offshore|Bunbury\s+offshore|\bGEA-?5\b|BuhaWind|Guimaras\s+Strait|La\s+Gan|Thang\s+Long\s+Wind|Bac\s+Lieu|\bPetroVietnam\b|\bEVN\b|Sun\s+Cable|ASEAN\s+Power\s+Grid|\bEMA\s+Singapore\b|Energy\s+Market\s+Authority|Philippines\s+DOE|Australian\s+Energy\s+Regulator|\bCIS\b.{0,12}offshore|Clean\s+Energy\s+Regulator/i;

export const APAC_PLACE_ENTITIES =
  /\bGippsland\b|\bVictoria\b|\bIllawarra\b|\bHunter\b|\bPortland\b|\bLuzon\b|\bCavite\b|\bBatangas\b|\bGuimaras\b|\bIlocos\b|\bBinh\s+Thuan\b|\bNinh\s+Thuan\b|\bBa\s+Ria\b|\bJurong\b|\bTuas\b|\bGujarat\b|\bTamil\s+Nadu\b|\bTaranaki\b/i;

export const APAC_GEO =
  /\bAustralia\b|\bAustralian\b|澳洲|澳大利亞|\bPhilippines\b|\bPhilippine\b|菲律賓|\bVietnam\b|\bVietnamese\b|越南|\bSingapore\b|\bSingaporean\b|新加坡|\bIndia\b|印度|\bNew\s+Zealand\b|紐西蘭|\bIndonesia\b|印尼|\bMalaysia\b|馬來西亞|\bAPAC\b|Asia-?Pacific|\bASEAN\b/i;

export const APAC_POWER_SYSTEM_KEYWORDS =
  /power\s+imports?|electricity\s+imports?|low-?carbon\s+(?:power\s+)?imports?|cross-?border\s+(?:power|electricity|grid|interconnector)|Sun\s+Cable|ASEAN\s+Power\s+Grid|\bDPPA\b|direct\s+power\s+purchase|corporate\s+PPA|6\s*GW.{0,16}(?:import|low-?carbon)|subsea\s+(?:power\s+)?cable.{0,20}(?:Singapore|Australia|Indonesia|Malaysia|Vietnam|Philippines)|電力進口|跨境輸電|企業購電/i;

const FOREIGN_FOR_APAC =
  /台灣|臺灣|\bTaiwan\b|日本|\bJapan\b|韓國|南韓|South\s+Korea|\bKorea\b|美國|United\s+States|\bU\.S\.?\b|\bUS\b|New\s+York|\bNY\b|New\s+Jersey|\bNJ\b|Trump|英國|\bUK\b|\bBritain\b|Scotland|North\s+Sea|\bEurope\b|\bGermany\b|\bDenmark\b|\bNorway\b|\bPoland\b|\bNetherlands\b|OranjeWind|Hornsea|Dogger\s+Bank|\bFrance\b|\bChina\b|中國/i;

export function evaluateApacEnergySystemGate(article: {
  title: string;
  source: string;
  summary: string;
}): boolean {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return false;
  if (HK_OUTLET_SOURCES.test(article.source)) return false;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !APAC_GEO.test(coreText) &&
    !APAC_STRONG_ENTITIES.test(coreText)
  ) {
    return false;
  }

  if (!APAC_POWER_SYSTEM_KEYWORDS.test(coreText)) {
    return false;
  }

  if (!APAC_GEO.test(coreText) && !APAC_STRONG_ENTITIES.test(coreText)) {
    return false;
  }

  if (
    FOREIGN_FOR_APAC.test(coreTitle) &&
    !APAC_GEO.test(coreTitle) &&
    !APAC_STRONG_ENTITIES.test(coreTitle)
  ) {
    return false;
  }

  return true;
}

export function scoreApacRelevance(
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
  const energySystemMatched = options.energySystemMatched ?? false;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !APAC_GEO.test(coreText) &&
    !APAC_STRONG_ENTITIES.test(coreText) &&
    !(strongGatePassed && APAC_PLACE_ENTITIES.test(coreText))
  ) {
    return -99;
  }

  let score = 0;
  if (HK_OUTLET_SOURCES.test(article.source)) {
    score -= 2;
  }

  if (
    APAC_STRONG_ENTITIES.test(coreText) ||
    ((strongGatePassed || energySystemMatched) && APAC_PLACE_ENTITIES.test(coreText))
  ) {
    score += 3;
  }
  if (APAC_GEO.test(coreText)) score += 2;

  const hasApacInTitle =
    APAC_STRONG_ENTITIES.test(coreTitle) ||
    ((strongGatePassed || energySystemMatched) && APAC_PLACE_ENTITIES.test(coreTitle)) ||
    APAC_GEO.test(coreTitle);
  if (FOREIGN_FOR_APAC.test(coreTitle) && !hasApacInTitle) {
    score -= 4;
    score = Math.min(score, 1);
  }

  return score;
}
