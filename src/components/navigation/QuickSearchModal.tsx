import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useSubject } from '../../subjects/context';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({ open, onClose }) => {
  const { subject, bundle } = useSubject();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bundle.topics.slice(0, 8);
    return bundle.topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.introduction.whatItIs.toLowerCase().includes(q)
    );
  }, [bundle.topics, query]);

  if (!open) return null;

  const handleSelect = (topicId: string) => {
    setQuery('');
    onClose();
    navigate(`/subjects/${subject.id}/topics/${topicId}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              subject.searchPlaceholder || `Search ${subject.name} exam-relevant topics...`
            }
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {results.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelect(t.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-blue-50/70 dark:hover:bg-slate-800/60"
            >
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  <span className="font-mono text-blue-600 mr-2 dark:text-blue-400">{t.code}</span>
                  {t.title}
                </div>
                <div className="text-xs text-slate-500 line-clamp-1">{t.syllabusRef}</div>
              </div>
            </button>
          ))}
          {results.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-500">
              No matching exam-relevant topics found in {subject.name}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
