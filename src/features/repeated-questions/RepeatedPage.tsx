import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Repeat, Sparkles } from 'lucide-react';
import { useSubject } from '../../subjects/context';
import { getQuestionById, getTopicById } from '../../lib/subjectHelpers';
import { RichText } from '../../components/ui/MathText';

export const RepeatedPage: React.FC = () => {
  const { subject, bundle } = useSubject();
  const [filter, setFilter] = useState<'all' | 'exact' | 'conceptual'>('all');

  const groups = bundle.repeatedGroups.filter(
    (g) => filter === 'all' || g.matchType === filter
  );
  const exactCount = bundle.repeatedGroups.filter((g) => g.matchType === 'exact').length;
  const conceptCount = bundle.repeatedGroups.filter((g) => g.matchType === 'conceptual').length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 mb-2">
              <Repeat className="h-3.5 w-3.5" /> High-Probability GTU Exam Patterns
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Repeated &amp; Important Questions
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Strict concept-level analysis across {subject.examYears.join(', ')}—separating{' '}
              <strong>Exact / Near-Exact Repeats</strong> from{' '}
              <strong>Conceptually Similar Questions</strong> (same core algorithm/theorem asked with different wording or numerical inputs).
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              All ({bundle.repeatedGroups.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('exact')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === 'exact' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Exact Repeated ({exactCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('conceptual')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === 'conceptual'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Conceptually Similar ({conceptCount})
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {groups.map((grp) => {
          const topic = getTopicById(bundle, grp.topicId);
          const questions = grp.questionIds
            .map((qid) => getQuestionById(bundle, qid))
            .filter((q): q is NonNullable<typeof q> => Boolean(q));
          const years = Array.from(new Set(questions.map((q) => q.year))).sort();

          return (
            <div
              key={grp.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        grp.matchType === 'exact'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                          : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                      }`}
                    >
                      {grp.matchType === 'exact' ? (
                        <>
                          <Repeat className="h-3 w-3" /> Exact / Near-Exact Repeat
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3 w-3" /> Conceptually Similar
                        </>
                      )}
                    </span>
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-slate-200 dark:text-slate-900">
                      {questions.length} Appearances ({years.join(', ')})
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {grp.conceptTitle}
                  </h2>
                </div>

                {topic && (
                  <Link
                    to={`/subjects/${subject.id}/topics/${topic.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition"
                  >
                    Study Topic {topic.code} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                <RichText text={grp.description} />
              </p>

              <div className="space-y-2 pt-1">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex-1 text-slate-800 dark:text-slate-200">
                      <span className="font-mono font-bold text-slate-900 dark:text-white mr-2">
                        [{q.year} {q.questionNumber}
                        {q.subQuestion}]
                      </span>
                      <RichText text={q.questionText.split('\n')[0]} />
                    </div>
                    <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono font-bold text-slate-700 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300">
                      {q.marks} Marks
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
