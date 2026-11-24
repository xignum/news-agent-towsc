import { useState } from 'react';
import { ExternalLink, Clock, Copy, Check } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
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

function formatDate(dateString?: string): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const [copied, setCopied] = useState(false);

  const copyUrl = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (article.link) {
      navigator.clipboard.writeText(article.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isChinese = article.language === 'zh';

  return (
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:border-sky-300 hover:shadow-md hover:bg-slate-50/50"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg md:text-xl font-semibold text-slate-900 group-hover:text-sky-700 leading-snug">
          {article.title}
        </h2>
        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-600 transition-colors mt-1" />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
          {article.source}
        </span>

        {isChinese && (
          <span className="inline-flex items-center rounded-md bg-amber-50 px-1.5 py-0.5 font-medium text-amber-700 border border-amber-200/60">
            繁中
          </span>
        )}

        {article.pubDate && (
          <>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-slate-400" />
              <span>{formatRelativeTime(article.pubDate)}</span>
              <span className="text-slate-400">({formatDate(article.pubDate)})</span>
            </span>
          </>
        )}

        <button
          onClick={copyUrl}
          title="Copy article link"
          className="ml-auto inline-flex items-center gap-1 text-slate-400 hover:text-slate-700 transition-colors p-1"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-600" />
              <span className="text-emerald-600 font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy link</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
        {article.summary}
      </p>
    </a>
  );
}
