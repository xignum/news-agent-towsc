import { useState, useMemo, useEffect, useRef } from 'react';
import {
  Languages,
  ThumbsUp,
  ThumbsDown,
  SlidersHorizontal,
  Download,
  Upload,
  RotateCcw,
  X,
  Building2,
} from 'lucide-react';
import {
  Article,
  ArticleTimeFilter,
  FeedCategory,
  FeedSortMode,
  OlderTimeFilter,
  TOPIC_TAGS,
  TopicTag,
} from '../types';
import { auth } from '../firebase';
import {
  TrainingState,
  WorkspaceStatus,
  StoredWeightEntry,
  toVoteKey,
} from '../hooks/useSharedTraining';

interface ArticleListProps {
  category: FeedCategory;
  articles: Article[];
  loading?: boolean;
  sortMode: FeedSortMode;
  onSortModeChange: (mode: FeedSortMode) => void;
  timeFilter: ArticleTimeFilter;
  onTimeFilterChange: (filter: ArticleTimeFilter) => void;
  olderTimeFilter: OlderTimeFilter;
  onOlderTimeFilterChange: (filter: OlderTimeFilter) => void;
  training: TrainingState;
  pendingVoteIds: Set<string>;
  workspaceStatus: WorkspaceStatus;
  allowedDomain: string;
  isBootstrapAdmin: boolean;
  authBusy: boolean;
  onVote: (article: Article, targetVote: 'like' | 'dislike') => Promise<void>;
  onRemoveWeight: (key: string) => Promise<void>;
  onResetTraining: () => Promise<void>;
  onImportTraining: (data: {
    weights: Record<string, StoredWeightEntry>;
    votes: Record<string, 'like' | 'dislike'>;
  }) => Promise<void>;
  onUpdateCompanyDomain: (domain: string) => Promise<string | null>;
  onSignIn: () => Promise<void>;
}

const TOPIC_BADGE_STYLES: Record<TopicTag, string> = {
  'Wind Farm Update':
    'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/80 dark:hover:bg-sky-900/60',
  'Project Risk & Exits':
    'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/80 dark:hover:bg-orange-900/60',
  'Safety & Incidents':
    'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80 dark:hover:bg-red-900/60',
  'Security, Legal & Trade':
    'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200 hover:bg-fuchsia-100 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 dark:border-fuchsia-800/80 dark:hover:bg-fuchsia-900/60',
  'Government & Policy':
    'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/80 dark:hover:bg-rose-900/60',
  'Tenders & Permitting':
    'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/80 dark:hover:bg-indigo-900/60',
  'Supply Chain & Contracts':
    'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/80 dark:hover:bg-teal-900/60',
  'Decommissioning & Circularity':
    'bg-lime-50 text-lime-800 border-lime-200 hover:bg-lime-100 dark:bg-lime-950/60 dark:text-lime-300 dark:border-lime-800/80 dark:hover:bg-lime-900/60',
  'Vessel & Maritime':
    'bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/80 dark:hover:bg-cyan-900/60',
  'Environment & Ecology':
    'bg-green-50 text-green-800 border-green-200 hover:bg-green-100 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800/80 dark:hover:bg-green-900/60',
  'Finance & CPPA':
    'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80 dark:hover:bg-emerald-900/60',
  'Floating Wind':
    'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/80 dark:hover:bg-violet-900/60',
  'Grid & Storage':
    'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700/80',
  'Power Market & Grid':
    'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80 dark:hover:bg-amber-900/60',
  'Energy Mix & Policy':
    'bg-purple-50 text-purple-800 border-purple-200 hover:bg-purple-100 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/80 dark:hover:bg-purple-900/60',
};

const TOPIC_ACTIVE_STYLES: Record<TopicTag, string> = {
  'Wind Farm Update': 'bg-sky-600 text-white border-sky-600',
  'Project Risk & Exits': 'bg-orange-600 text-white border-orange-600',
  'Safety & Incidents': 'bg-red-600 text-white border-red-600',
  'Security, Legal & Trade': 'bg-fuchsia-700 text-white border-fuchsia-700',
  'Government & Policy': 'bg-rose-600 text-white border-rose-600',
  'Tenders & Permitting': 'bg-indigo-600 text-white border-indigo-600',
  'Supply Chain & Contracts': 'bg-teal-600 text-white border-teal-600',
  'Decommissioning & Circularity': 'bg-lime-700 text-white border-lime-700',
  'Vessel & Maritime': 'bg-cyan-600 text-white border-cyan-600',
  'Environment & Ecology': 'bg-green-700 text-white border-green-700',
  'Finance & CPPA': 'bg-emerald-600 text-white border-emerald-600',
  'Floating Wind': 'bg-violet-600 text-white border-violet-600',
  'Grid & Storage': 'bg-slate-700 text-white border-slate-700',
  'Power Market & Grid': 'bg-amber-600 text-white border-amber-600',
  'Energy Mix & Policy': 'bg-purple-600 text-white border-purple-600',
};

function getTopicBadgeClass(tag: TopicTag, isSelected: boolean): string {
  if (isSelected) {
    return TOPIC_ACTIVE_STYLES[tag] || 'bg-gray-800 text-white border-gray-800';
  }
  return (
    TOPIC_BADGE_STYLES[tag] ||
    'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
  );
}

function formatRelativeTime(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) {
    const diffMins = Math.max(1, Math.floor(diffMs / (1000 * 60)));
    return `${diffMins}m ago`;
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  if (diffDays === 1) {
    return 'Yesterday';
  }
  return `${diffDays}d ago`;
}

const PAGE_SIZE = 50;

function formatDate(dateString?: string): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ArticleList({
  category,
  articles,
  loading = false,
  sortMode,
  onSortModeChange,
  timeFilter,
  onTimeFilterChange,
  olderTimeFilter,
  onOlderTimeFilterChange,
  training,
  pendingVoteIds,
  workspaceStatus,
  allowedDomain,
  isBootstrapAdmin,
  authBusy,
  onVote,
  onRemoveWeight,
  onResetTraining,
  onImportTraining,
  onUpdateCompanyDomain,
  onSignIn,
}: ArticleListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [langFilter, setLangFilter] = useState<'all' | 'en' | 'zh' | 'ja' | 'ko'>('all');
  const [topicFilter, setTopicFilter] = useState<TopicTag | 'all'>('all');
  const [includeTwEnergyContext, setIncludeTwEnergyContext] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedClusterIds, setExpandedClusterIds] = useState<Set<string>>(new Set());

  const [showPrefs, setShowPrefs] = useState(false);
  const [showDisliked, setShowDisliked] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [importError, setImportError] = useState<string | null>(null);
  const [prefsDomainInput, setPrefsDomainInput] = useState(allowedDomain);
  const [prefsDomainMsg, setPrefsDomainMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [savingDomain, setSavingDomain] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Per-article headline translation state
  const [translatedVisibleIds, setTranslatedVisibleIds] = useState<Set<string>>(new Set());
  const [translatingIds, setTranslatingIds] = useState<Set<string>>(new Set());
  const [articleErrors, setArticleErrors] = useState<Record<string, string>>({});
  const [translationsByTitle, setTranslationsByTitle] = useState<Record<string, string>>({});

  useEffect(() => {
    setPrefsDomainInput(allowedDomain);
  }, [allowedDomain]);

  // Seed translations cache from persisted server-side ingest translations
  useEffect(() => {
    const prefilled: Record<string, string> = {};
    for (const art of articles) {
      if (art.language && art.language !== 'en' && art.titleEn) {
        prefilled[art.title] = art.titleEn;
      }
      for (const rel of art.relatedSources || []) {
        if (rel.language && rel.language !== 'en' && rel.titleEn) {
          prefilled[rel.title] = rel.titleEn;
        }
      }
    }
    if (Object.keys(prefilled).length > 0) {
      setTranslationsByTitle((prev) => ({ ...prefilled, ...prev }));
    }
  }, [articles]);

  const supportsEnergyContext =
    category === 'taiwan' ||
    category === 'china' ||
    category === 'japan' ||
    category === 'korea' ||
    category === 'apac';

  const energyContextCount = useMemo(() => {
    if (!supportsEnergyContext) return 0;
    return articles.filter(
      (a) => a.scope === 'energy_system' || a.scope === 'other_renewable'
    ).length;
  }, [articles, supportsEnergyContext]);

  const scopeFilteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const effectiveScope = a.scope ?? 'offshore_wind';
      if (!supportsEnergyContext) {
        return effectiveScope === 'offshore_wind';
      }
      if (!includeTwEnergyContext) {
        return effectiveScope === 'offshore_wind';
      }
      return true;
    });
  }, [articles, supportsEnergyContext, includeTwEnergyContext]);

  // Reset topic and language filters if selected value no longer has items after category/scope switch
  useEffect(() => {
    if (loading) return;
    if (
      topicFilter !== 'all' &&
      !scopeFilteredArticles.some((a) => a.topics?.includes(topicFilter))
    ) {
      setTopicFilter('all');
    }
    if (
      langFilter !== 'all' &&
      !scopeFilteredArticles.some((a) => a.language === langFilter)
    ) {
      setLangFilter('all');
    }
  }, [scopeFilteredArticles, loading, topicFilter, langFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, sortMode, timeFilter, olderTimeFilter, searchTerm, langFilter, topicFilter, includeTwEnergyContext]);

  const availableLanguages = useMemo(() => {
    const langs = new Set<'en' | 'zh' | 'ja' | 'ko'>();
    for (const art of scopeFilteredArticles) {
      if (art.language) langs.add(art.language);
    }
    return langs;
  }, [scopeFilteredArticles]);

  const toggleCluster = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedClusterIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleVote = (
    e: React.MouseEvent,
    article: Article,
    targetVote: 'like' | 'dislike'
  ) => {
    e.preventDefault();
    e.stopPropagation();
    void onVote(article, targetVote);
  };

  const removeWeightKey = (key: string) => {
    void onRemoveWeight(key);
  };

  const resetTraining = () => {
    setImportError(null);
    void onResetTraining();
  };

  const exportPreferences = () => {
    const blob = new Blob([JSON.stringify(training, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wind-news-preferences.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (
        !parsed ||
        typeof parsed.weights !== 'object' ||
        typeof parsed.votes !== 'object'
      ) {
        throw new Error('Invalid preferences file format.');
      }
      await onImportTraining({
        weights: parsed.weights || {},
        votes: parsed.votes || {},
      });
    } catch (err: any) {
      setImportError(err?.message || 'Could not import preferences JSON.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSavePrefsDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    setPrefsDomainMsg(null);
    setSavingDomain(true);
    try {
      const errMsg = await onUpdateCompanyDomain(prefsDomainInput);
      if (errMsg) {
        setPrefsDomainMsg({ type: 'err', text: errMsg });
      } else {
        setPrefsDomainMsg({ type: 'ok', text: 'Company email domain saved and synced.' });
      }
    } finally {
      setSavingDomain(false);
    }
  };

  // Articles matching scope + language + time + search (used to calculate accurate topic counts)
  const baseFilteredArticles = useMemo(() => {
    const now = Date.now();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
    return scopeFilteredArticles.filter((item) => {
      if (langFilter !== 'all' && item.language !== langFilter) return false;

      if (item.pubDate) {
        const itemTime = new Date(item.pubDate).getTime();
        if (!isNaN(itemTime)) {
          const diffMs = now - itemTime;
          if (sortMode === 'older') {
            if (diffMs > fourteenDaysMs) return false;
            if (olderTimeFilter === '8-14d' && diffMs <= sevenDaysMs) return false;
          } else {
            if (timeFilter === '24h' && diffMs > 24 * 60 * 60 * 1000) return false;
            if (timeFilter === '3d' && diffMs > 3 * 24 * 60 * 60 * 1000) return false;
            if (timeFilter === '7d' && diffMs > sevenDaysMs) return false;
          }
        }
      } else if (sortMode === 'older' && olderTimeFilter === '8-14d') {
        return false;
      }

      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const translated = translationsByTitle[item.title] || '';
        const inTitle = item.title.toLowerCase().includes(query);
        const inTranslated = translated.toLowerCase().includes(query);
        const inSummary = item.summary.toLowerCase().includes(query);
        const inSource = item.source.toLowerCase().includes(query);
        const inTopic = item.topics?.some((t) => t.toLowerCase().includes(query));
        const inRelated = item.relatedSources?.some(
          (r) =>
            r.title.toLowerCase().includes(query) ||
            r.source.toLowerCase().includes(query)
        );
        return (
          inTitle ||
          inTranslated ||
          inSummary ||
          inSource ||
          Boolean(inTopic) ||
          Boolean(inRelated)
        );
      }

      return true;
    });
  }, [scopeFilteredArticles, searchTerm, langFilter, timeFilter, olderTimeFilter, sortMode, translationsByTitle]);

  const topicCounts = useMemo(() => {
    const counts = new Map<TopicTag, number>();
    for (const tag of TOPIC_TAGS) counts.set(tag, 0);
    for (const art of baseFilteredArticles) {
      for (const tag of art.topics || []) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return counts;
  }, [baseFilteredArticles]);

  const scoredAndFiltered = useMemo(() => {
    const now = Date.now();
    const list =
      topicFilter === 'all'
        ? baseFilteredArticles
        : baseFilteredArticles.filter((item) =>
            item.topics?.includes(topicFilter)
          );

    const enriched = list.map((article) => {
      const voteKey = toVoteKey(article.id);
      const vote = training.votes[voteKey] ?? training.votes[article.id];
      const pubTime = article.pubDate ? new Date(article.pubDate).getTime() : now;
      const ageHours = isNaN(pubTime) ? 48 : Math.max(0, (now - pubTime) / 3600000);
      const recencyScore = 6 * Math.exp(-ageHours / 36);
      const consensusBoost = Math.min(
        4.5,
        (article.relatedSources?.length || 0) * 1.5
      );
      const sourceBoost =
        article.sourcePriority === 3 ? 1.5 : article.sourcePriority === 2 ? 0.5 : 0;

      let prefScore = 0;
      const matchedReasons: { label: string; weight: number }[] = [];
      for (const feat of article.features || []) {
        const entry = training.weights[feat.key];
        if (entry && entry.weight !== 0) {
          prefScore += entry.weight;
          matchedReasons.push({ label: entry.label, weight: entry.weight });
        }
      }
      matchedReasons.sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight));

      const directVoteBoost = vote === 'like' ? 2.5 : vote === 'dislike' ? -99 : 0;
      const finalScore =
        recencyScore + consensusBoost + sourceBoost + prefScore + directVoteBoost;

      return {
        article,
        vote,
        prefScore,
        finalScore,
        pubTime: isNaN(pubTime) ? 0 : pubTime,
        topReasons: matchedReasons.slice(0, 3),
      };
    });

    if (sortMode === 'top') {
      enriched.sort((a, b) => {
        if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore;
        return b.pubTime - a.pubTime;
      });
    } else {
      enriched.sort((a, b) => b.pubTime - a.pubTime);
    }

    return enriched;
  }, [baseFilteredArticles, topicFilter, training, sortMode]);

  const visibleItems = useMemo(() => {
    if (sortMode !== 'top') return scoredAndFiltered;
    return scoredAndFiltered.filter((item) => item.vote !== 'dislike');
  }, [scoredAndFiltered, sortMode]);

  const totalPages = Math.max(1, Math.ceil(visibleItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return visibleItems.slice(start, start + PAGE_SIZE);
  }, [visibleItems, safePage]);

  const dislikedItems = useMemo(() => {
    if (sortMode !== 'top') return [];
    return scoredAndFiltered.filter((item) => item.vote === 'dislike');
  }, [scoredAndFiltered, sortMode]);

  const weightEntries = useMemo(() => {
    return Object.entries(training.weights).sort(
      (a, b) => Math.abs(b[1].weight) - Math.abs(a[1].weight)
    );
  }, [training.weights]);

  const voteStats = useMemo(() => {
    let likes = 0;
    let dislikes = 0;
    for (const v of Object.values(training.votes)) {
      if (v === 'like') likes++;
      if (v === 'dislike') dislikes++;
    }
    return { likes, dislikes };
  }, [training.votes]);

  const handleToggleTranslateArticle = async (
    e: React.MouseEvent,
    article: Article
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setArticleErrors((prev) => {
      if (!prev[article.id]) return prev;
      const next = { ...prev };
      delete next[article.id];
      return next;
    });

    if (translationsByTitle[article.title]) {
      setTranslatedVisibleIds((prev) => {
        const next = new Set(prev);
        if (next.has(article.id)) {
          next.delete(article.id);
        } else {
          next.add(article.id);
        }
        return next;
      });
      return;
    }

    if (translatingIds.has(article.id)) return;

    setTranslatingIds((prev) => new Set(prev).add(article.id));
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Please sign in with Google to translate non-English headlines.');
      }
      const idToken = await currentUser.getIdToken();

      const res = await fetch('/api/translate-headlines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          items: [{ id: article.id, title: article.title }],
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data?.error || `Translation failed (HTTP ${res.status})`
        );
      }

      const translated = data?.translations?.[article.id];
      if (!translated || typeof translated !== 'string') {
        throw new Error('No translation returned for this headline.');
      }

      setTranslationsByTitle((prev) => ({
        ...prev,
        [article.title]: translated,
      }));
      setTranslatedVisibleIds((prev) => new Set(prev).add(article.id));
    } catch (err: any) {
      setArticleErrors((prev) => ({
        ...prev,
        [article.id]: err?.message || 'Unable to translate headline right now.',
      }));
    } finally {
      setTranslatingIds((prev) => {
        const next = new Set(prev);
        next.delete(article.id);
        return next;
      });
    }
  };

  const copyUrl = (e: React.MouseEvent, link: string, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (link && navigator.clipboard) {
      navigator.clipboard.writeText(link);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleTopicClick = (e: React.MouseEvent, tag: TopicTag) => {
    e.preventDefault();
    e.stopPropagation();
    setTopicFilter((prev) => (prev === tag ? 'all' : tag));
  };

  return (
    <div>
      {/* Search and Filter Controls */}
      <div className="mb-6 space-y-3">
        {/* Search input */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles, companies, topics, locations..."
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 py-2 px-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Row 1: Feed Order, Language, Time & Preferences */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Sort / Training Mode */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Feed:</span>
              <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-0.5">
                <button
                  type="button"
                  onClick={() => onSortModeChange('top')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    sortMode === 'top'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Top Stories
                </button>
                <button
                  type="button"
                  onClick={() => onSortModeChange('latest')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    sortMode === 'latest'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Latest
                </button>
                <button
                  type="button"
                  onClick={() => onSortModeChange('older')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    sortMode === 'older'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Older News
                </button>
              </div>
            </div>

            {/* Language filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Language:</span>
              <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setLangFilter('all')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    langFilter === 'all'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setLangFilter('en')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    langFilter === 'en'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  EN
                </button>
                {availableLanguages.has('zh') && (
                  <button
                    type="button"
                    onClick={() => setLangFilter('zh')}
                    className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      langFilter === 'zh'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    {category === 'china' ? '中文' : '繁中'}
                  </button>
                )}
                {availableLanguages.has('ja') && (
                  <button
                    type="button"
                    onClick={() => setLangFilter('ja')}
                    className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      langFilter === 'ja'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    日本語
                  </button>
                )}
                {availableLanguages.has('ko') && (
                  <button
                    type="button"
                    onClick={() => setLangFilter('ko')}
                    className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      langFilter === 'ko'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    한국어
                  </button>
                )}
              </div>
            </div>

            {/* Time window filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Time:</span>
              {sortMode === 'older' ? (
                <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-0.5">
                  <button
                    type="button"
                    onClick={() => onOlderTimeFilterChange('8-14d')}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      olderTimeFilter === '8-14d'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    8–14d
                  </button>
                  <button
                    type="button"
                    onClick={() => onOlderTimeFilterChange('14d')}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      olderTimeFilter === '14d'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    All 14d
                  </button>
                </div>
              ) : (
                <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-0.5">
                  <button
                    type="button"
                    onClick={() => onTimeFilterChange('24h')}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      timeFilter === '24h'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    24h
                  </button>
                  <button
                    type="button"
                    onClick={() => onTimeFilterChange('3d')}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      timeFilter === '3d'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    3d
                  </button>
                  <button
                    type="button"
                    onClick={() => onTimeFilterChange('7d')}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      timeFilter === '7d'
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    7d
                  </button>
                </div>
              )}
            </div>

            {/* Taiwan & Other APAC energy_system lane toggle */}
            {supportsEnergyContext && (
              <div className="flex items-center gap-1.5">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Scope:</span>
                <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-0.5">
                  <button
                    type="button"
                    onClick={() => setIncludeTwEnergyContext(false)}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      !includeTwEnergyContext
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    Wind Only
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeTwEnergyContext(true)}
                    className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                      includeTwEnergyContext
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    + Energy Context{energyContextCount > 0 ? ` (${energyContextCount})` : ''}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Trained Preferences Toggle */}
          <button
            type="button"
            onClick={() => setShowPrefs((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium transition-colors cursor-pointer ${
              showPrefs || weightEntries.length > 0
                ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 border-gray-900 dark:border-gray-100 hover:bg-gray-800 dark:hover:bg-gray-200'
                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>
              Preferences{weightEntries.length > 0 ? ` (${weightEntries.length})` : ''}
            </span>
          </button>
        </div>

        {/* Collapsible Trained Preferences Panel */}
        {showPrefs && (
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/90 p-3.5 text-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  Trained Feed Weights
                </span>
                <span className="text-gray-500 dark:text-gray-400 ml-2">
                  {voteStats.likes} like{voteStats.likes === 1 ? '' : 's'} ·{' '}
                  {voteStats.dislikes} dislike{voteStats.dislikes === 1 ? '' : 's'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={exportPreferences}
                  className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  <span>Import JSON</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                {(weightEntries.length > 0 ||
                  voteStats.likes + voteStats.dislikes > 0) && (
                  <button
                    type="button"
                    onClick={resetTraining}
                    className="inline-flex items-center gap-1 rounded border border-red-200 dark:border-red-800/80 bg-white dark:bg-gray-800 px-2 py-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
                {workspaceStatus === 'connected' ? (
                  <span>
                    {allowedDomain ? (
                      <>
                        Shared Company Memory active for{' '}
                        <strong className="text-emerald-700 dark:text-emerald-400">@{allowedDomain}</strong>
                      </>
                    ) : (
                      <>
                        Synced to Cloud (Admin-only until company domain is set)
                      </>
                    )}
                  </span>
                ) : (
                  <span>
                    Stored locally in this browser.{' '}
                    <button
                      type="button"
                      onClick={() => void onSignIn()}
                      disabled={authBusy}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                    >
                      Sign in with Google
                    </button>{' '}
                    to sync across your company team.
                  </span>
                )}
              </div>
            </div>

            {isBootstrapAdmin && workspaceStatus === 'connected' && (
              <form
                onSubmit={handleSavePrefsDomain}
                className="flex flex-wrap items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-800"
              >
                <label className="font-medium text-gray-700 dark:text-gray-300">Company Email Domain:</label>
                <input
                  type="text"
                  value={prefsDomainInput}
                  onChange={(e) => setPrefsDomainInput(e.target.value)}
                  placeholder="company.com"
                  className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-xs text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={savingDomain}
                  className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 py-1 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer disabled:opacity-60"
                >
                  {savingDomain ? 'Saving...' : 'Update Domain'}
                </button>
                {prefsDomainMsg && (
                  <span
                    className={
                      prefsDomainMsg.type === 'err'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }
                  >
                    {prefsDomainMsg.text}
                  </span>
                )}
              </form>
            )}

            {importError && (
              <p className="text-red-600 dark:text-red-400">⚠️ {importError}</p>
            )}

            {weightEntries.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">
                Click <strong>Like</strong> or <strong>Dislike</strong> on any article
                below to train which companies, topics, and sources appear first in{' '}
                <strong>Top Stories</strong>.
                {workspaceStatus === 'connected'
                  ? ' Changes sync automatically across all devices for your company team.'
                  : ' Sign in above to persist and share weights across devices.'}
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {weightEntries.map(([key, entry]) => {
                  const isPos = entry.weight > 0;
                  return (
                    <span
                      key={key}
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-medium ${
                        isPos
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80'
                          : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800/80'
                      }`}
                    >
                      <span>
                        {isPos ? `+${entry.weight}` : entry.weight} {entry.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeWeightKey(key)}
                        aria-label={`Remove ${entry.label}`}
                        className="hover:opacity-70 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Filter Row 2: Topic Tags */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs pt-0.5">
          <span className="text-gray-500 dark:text-gray-400 font-medium mr-0.5">Topics:</span>
          <button
            type="button"
            onClick={() => setTopicFilter('all')}
            className={`rounded border px-2 py-0.5 font-medium transition-colors cursor-pointer ${
              topicFilter === 'all'
                ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 border-gray-900 dark:border-gray-100'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            All ({baseFilteredArticles.length})
          </button>
          {TOPIC_TAGS.map((tag) => {
            const count = topicCounts.get(tag) || 0;
            if (count === 0 && topicFilter !== tag) return null;
            const isSelected = topicFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setTopicFilter(isSelected ? 'all' : tag)}
                className={`rounded border px-2 py-0.5 font-medium transition-colors cursor-pointer ${getTopicBadgeClass(tag, isSelected)}`}
              >
                {tag} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4 pt-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse border border-gray-200 dark:border-gray-800 rounded-lg p-4 shadow-sm"
            >
              <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2" />
              <div className="h-4 bg-gray-100 dark:bg-gray-800/70 rounded w-1/3 mb-3" />
              <div className="h-4 bg-gray-100 dark:bg-gray-800/70 rounded w-full" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Empty State */}
          {visibleItems.length === 0 && (
            <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center text-gray-500 dark:text-gray-400">
              <p className="font-medium text-gray-700 dark:text-gray-200">No articles found</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {searchTerm
                  ? `No articles matched "${searchTerm}". Try another keyword or clear filters.`
                  : 'No articles found for the selected topic, language, or time range.'}
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setLangFilter('all');
                  onTimeFilterChange('24h');
                  onOlderTimeFilterChange('8-14d');
                  setTopicFilter('all');
                }}
                className="mt-3 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Article List */}
          <div className="space-y-4">
        {paginatedItems.map(({ article, vote, prefScore, topReasons }) => {
          const isNonEnglish = Boolean(article.language && article.language !== 'en');
          const langBadgeLabel =
            article.language === 'zh'
              ? category === 'china'
                ? '中文'
                : '繁中'
              : article.language === 'ja'
                ? '日本語'
                : article.language === 'ko'
                  ? '한국어'
                  : null;
          const cachedTranslation = isNonEnglish
            ? translationsByTitle[article.title]
            : undefined;
          const isShowingTranslation =
            Boolean(cachedTranslation) && translatedVisibleIds.has(article.id);
          const isTranslatingThis = translatingIds.has(article.id);
          const articleError = articleErrors[article.id];
          const relatedCount = article.relatedSources?.length ?? 0;
          const isExpanded = expandedClusterIds.has(article.id);
          const isVotingThis = pendingVoteIds.has(toVoteKey(article.id));

          return (
            <div
              key={article.id}
              className={`border rounded-lg p-4 shadow-xs transition-colors ${
                vote === 'like'
                  ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/20 dark:bg-emerald-950/25 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/40'
                  : vote === 'dislike'
                    ? 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 opacity-65'
                    : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/70 hover:bg-gray-50 dark:hover:bg-gray-900'
              }`}
            >
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 leading-snug group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {isShowingTranslation ? cachedTranslation : article.title}
                </h2>
                {isShowingTranslation && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-normal">
                    {article.title}
                  </p>
                )}
              </a>

              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-gray-700 dark:text-gray-200">{article.source}</span>
                {/^(?:LinkedIn|Facebook)$/i.test(article.source.trim()) && (
                  <span className="rounded bg-sky-50 dark:bg-sky-950/60 px-1.5 py-0.2 text-[11px] font-medium text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/70">
                    Social
                  </span>
                )}
                {langBadgeLabel && (
                  <span className="rounded bg-amber-50 dark:bg-amber-950/60 px-1.5 py-0.2 text-[11px] font-medium text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">
                    {langBadgeLabel}
                  </span>
                )}
                {(article.scope === 'energy_system' || article.scope === 'other_renewable') && (
                  <span className="rounded bg-purple-50 dark:bg-purple-950/60 px-1.5 py-0.2 text-[11px] font-medium text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/70">
                    {article.scope === 'energy_system'
                      ? category === 'apac'
                        ? 'APAC Energy Context'
                        : category === 'china'
                          ? 'CN Energy Context'
                          : category === 'japan'
                            ? 'JP Energy Context'
                            : category === 'korea'
                              ? 'KR Energy Context'
                              : category === 'taiwan'
                                ? 'TW Energy Context'
                                : 'Energy Context'
                      : 'Other Renewable'}
                  </span>
                )}
                {article.pubDate && (
                  <>
                    <span>·</span>
                    <span>{formatRelativeTime(article.pubDate)}</span>
                    <span className="text-gray-400 dark:text-gray-500">({formatDate(article.pubDate)})</span>
                  </>
                )}
                {relatedCount > 0 && (
                  <button
                    type="button"
                    onClick={(e) => toggleCluster(e, article.id)}
                    className="rounded bg-blue-50 dark:bg-sky-950/60 px-2 py-0.5 text-[11px] font-medium text-blue-700 dark:text-sky-300 border border-blue-200 dark:border-sky-800/70 hover:bg-blue-100 dark:hover:bg-sky-900/60 transition-colors cursor-pointer"
                  >
                    {isExpanded
                      ? 'Hide other sources'
                      : `+${relatedCount} other source${relatedCount === 1 ? '' : 's'}`}
                  </button>
                )}

                <div className="ml-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isVotingThis}
                    onClick={(e) => handleVote(e, article, 'like')}
                    title={vote === 'like' ? 'Remove Like' : 'Like (boost similar topics & entities)'}
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                      vote === 'like'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700'
                    }`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={isVotingThis}
                    onClick={(e) => handleVote(e, article, 'dislike')}
                    title={vote === 'dislike' ? 'Remove Dislike' : 'Dislike (lower similar topics & entities)'}
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                      vote === 'dislike'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:text-rose-700 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700'
                    }`}
                  >
                    <ThumbsDown className="w-3 h-3" />
                  </button>
                  {isNonEnglish && (
                    <button
                      type="button"
                      onClick={(e) => handleToggleTranslateArticle(e, article)}
                      disabled={isTranslatingThis}
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                        isShowingTranslation
                          ? 'bg-blue-50 dark:bg-sky-950/60 text-blue-700 dark:text-sky-300 border-blue-200 dark:border-sky-800/70 hover:bg-blue-100 dark:hover:bg-sky-900/60'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <Languages className="w-3 h-3" />
                      <span>
                        {isTranslatingThis
                          ? 'Translating...'
                          : isShowingTranslation
                            ? 'Show Original'
                            : cachedTranslation
                              ? 'Show EN'
                              : 'Translate'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={(e) => copyUrl(e, article.link, article.id)}
                    className="text-xs text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer ml-1"
                  >
                    {copiedId === article.id ? '✓ Copied' : 'Copy link'}
                  </button>
                </div>
              </div>

              {articleError && (
                <p className="text-xs text-red-600 dark:text-red-400 mb-2">⚠️ {articleError}</p>
              )}

              {/* Topic Badges + Trained Boost Hint */}
              {((article.topics && article.topics.length > 0) ||
                (sortMode === 'top' && topReasons.length > 0 && Math.abs(prefScore) >= 0.4)) && (
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  {article.topics.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={(e) => handleTopicClick(e, tag)}
                      className={`rounded border px-1.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${getTopicBadgeClass(tag, topicFilter === tag)}`}
                    >
                      {tag}
                    </button>
                  ))}
                  {sortMode === 'top' &&
                    topReasons.length > 0 &&
                    Math.abs(prefScore) >= 0.4 && (
                      <span
                        className={`text-[11px] ml-1 ${
                          prefScore > 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {prefScore > 0 ? 'Boosted:' : 'Lowered:'}{' '}
                        {topReasons.map((r) => r.label).join(', ')}
                      </span>
                    )}
                </div>
              )}

              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{article.summary}</p>
              </a>

              {relatedCount > 0 && isExpanded && (
                <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-gray-800 space-y-1.5">
                  <div className="text-[11px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                    Also covered by
                  </div>
                  {article.relatedSources!.map((rel) => (
                    <a
                      key={rel.id}
                      href={rel.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-baseline justify-between gap-2 text-xs text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-sky-400 hover:underline"
                    >
                      <span className="truncate">{rel.title}</span>
                      <span className="shrink-0 font-medium text-gray-500 dark:text-gray-400">
                        {rel.source}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* UI Pagination Controls (keeps API feed output whole) */}
      {totalPages > 1 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600 dark:text-gray-400">
          <span>
            Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, visibleItems.length)} of{' '}
            {visibleItems.length} articles (Page {safePage} of {totalPages})
          </span>
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Collapsed Disliked Articles Drawer in Top Stories Mode */}
      {dislikedItems.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
          <button
            type="button"
            onClick={() => setShowDisliked((prev) => !prev)}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium cursor-pointer"
          >
            {showDisliked
              ? `Hide ${dislikedItems.length} disliked article${dislikedItems.length === 1 ? '' : 's'}`
              : `Show ${dislikedItems.length} hidden disliked article${dislikedItems.length === 1 ? '' : 's'}`}
          </button>
          {showDisliked && (
            <div className="mt-3 space-y-2">
              {dislikedItems.map(({ article }) => (
                <div
                  key={article.id}
                  className="flex items-center justify-between gap-3 rounded border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-xs text-gray-600 dark:text-gray-300"
                >
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:underline"
                  >
                    {article.title}
                  </a>
                  <button
                    type="button"
                    onClick={(e) => handleVote(e, article, 'dislike')}
                    className="shrink-0 text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                  >
                    Undo
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
        </>
      )}
    </div>
  );
}
