import React, { useMemo, useState } from 'react';
import { Search, Filter, RotateCcw } from 'lucide-react';
import { useSubject } from '../../subjects/context';
import type { ExamYear, Marks } from '../../types';
import { QuestionCard } from '../../components/study/QuestionCard';

export const AllQuestionsPage: React.FC = () => {
  const { subject, bundle } = useSubject();
  const [search, setSearch] = useState('');
  const [year, setYear] = useState<'all' | ExamYear>('all');
  const [marks, setMarks] = useState<'all' | Marks>('all');
  const [chapterId, setChapterId] = useState<string>('all');
  const [topicId, setTopicId] = useState<string>('all');

  const years = useMemo(() => {
    const s = new Set(bundle.questions.map((q) => q.year));
    return Array.from(s).sort((a, b) => a - b);
  }, [bundle.questions]);

  const marksOptions = useMemo(() => {
    const s = new Set(bundle.questions.map((q) => q.marks));
    return Array.from(s).sort((a, b) => a - b);
  }, [bundle.questions]);

  const availableTopics = useMemo(() => {
    return chapterId === 'all'
      ? bundle.topics
      : bundle.topics.filter((t) => t.chapterId === chapterId);
  }, [bundle.topics, chapterId]);

  const filtered = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return bundle.questions.filter((q) => {
      if (year !== 'all' && q.year !== year) return false;
      if (marks !== 'all' && q.marks !== marks) return false;
      if (
        chapterId !== 'all' &&
        q.chapterId !== chapterId &&
        !q.topicIds.some((tid) => availableTopics.some((t) => t.id === tid))
      ) {
        return false;
      }
      if (topicId !== 'all' && !q.topicIds.includes(topicId)) return false;
      if (qLower) {
        const hay = `${q.questionText} ${q.questionNumber} ${q.subQuestion} ${q.year}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [bundle.questions, search, year, marks, chapterId, topicId, availableTopics]);

  const resetFilters = () => {
    setSearch('');
    setYear('all');
    setMarks('all');
    setChapterId('all');
    setTopicId('all');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            All GTU Questions Bank
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Complete searchable archive of all <strong>{bundle.questions.length}</strong>{' '}
            {subject.name} questions across {years.join(', ')}.
          </p>
        </div>
        <span className="rounded-xl bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
          Showing {filtered.length} / {bundle.questions.length} Questions
        </span>
      </div>

      {/* Filters Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              subject.questionSearchPlaceholder || `Search ${subject.name} question text...`
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div>
            <label className="flex items-center gap-1 font-semibold text-slate-500 mb-1">
              <Filter className="h-3 w-3" /> Year
            </label>
            <select
              value={year}
              onChange={(e) =>
                setYear(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="all">
                All Years ({years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : years[0]})
              </option>
              {years.map((yr) => {
                const count = bundle.questions.filter((q) => q.year === yr).length;
                return (
                  <option key={yr} value={yr}>
                    Winter {yr} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-500 block mb-1">Marks</label>
            <select
              value={marks}
              onChange={(e) =>
                setMarks(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="all">All Marks</option>
              {marksOptions.map((m) => (
                <option key={m} value={m}>
                  {m} Marks
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-500 block mb-1">Chapter</label>
            <select
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setTopicId('all');
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="all">All {bundle.chapters.length} Chapters</option>
              {bundle.chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch. {c.number}: {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-500 block mb-1">Topic</label>
            <select
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="all">All Exam-Relevant Topics</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(search || year !== 'all' || marks !== 'all' || chapterId !== 'all' || topicId !== 'all') && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <RotateCcw className="h-3 w-3" /> Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          No questions match the selected filters. Try resetting your search query or filters.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((q) => (
            <QuestionCard key={q.id} question={q} showTopicLink={true} />
          ))}
        </div>
      )}
    </div>
  );
};
