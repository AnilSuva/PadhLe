import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Cpu,
  Eye,
  FunctionSquare,
  GitCompare,
  Repeat,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { useSubject } from '../../subjects/context';
import { getTopicById } from '../../lib/subjectHelpers';
import { MathBlock, RichText } from '../../components/ui/MathText';
import { SubjectVisual } from '../../components/study/SubjectVisual';

type RevisionTab = 'definitions' | 'formulas' | 'algorithms' | 'comparisons' | 'diagrams' | 'notes';

export const RevisionPage: React.FC = () => {
  const { subject, bundle } = useSubject();
  const [tab, setTab] = useState<RevisionTab>('definitions');

  const allDefinitions = bundle.topics.flatMap((t) =>
    t.definitions.map((d) => ({ ...d, topicId: t.id, topicCode: t.code, topicTitle: t.title }))
  );

  const allFormulas = bundle.topics.flatMap((t) =>
    t.formulas.map((f) => ({ ...f, topicId: t.id, topicCode: t.code, topicTitle: t.title }))
  );

  const allAlgorithms = bundle.topics
    .filter((t) => t.algorithm)
    .map((t) => ({
      algo: t.algorithm!,
      topicId: t.id,
      topicCode: t.code,
      topicTitle: t.title,
    }));

  const allComparisons = bundle.topics.flatMap((t) =>
    t.theory
      .filter((sec) => sec.table)
      .map((sec) => ({
        heading: sec.heading,
        table: sec.table!,
        topicId: t.id,
        topicCode: t.code,
        topicTitle: t.title,
      }))
  );

  const keyDiagrams =
    subject.keyDiagrams && subject.keyDiagrams.length > 0
      ? subject.keyDiagrams
      : bundle.topics.slice(0, 6).map((t) => ({
          topicId: t.id,
          title: t.visualTitle,
          visualId: t.visualId,
        }));

  const tabs: { id: RevisionTab; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'definitions', label: 'Definitions', icon: <BookOpen className="h-3.5 w-3.5" />, count: allDefinitions.length },
    { id: 'formulas', label: 'Formulas', icon: <FunctionSquare className="h-3.5 w-3.5" />, count: allFormulas.length },
    { id: 'algorithms', label: 'Algorithms', icon: <Cpu className="h-3.5 w-3.5" />, count: allAlgorithms.length },
    { id: 'comparisons', label: 'Differences & Tables', icon: <GitCompare className="h-3.5 w-3.5" />, count: allComparisons.length },
    { id: 'diagrams', label: 'Key Diagrams', icon: <Eye className="h-3.5 w-3.5" />, count: keyDiagrams.length },
    { id: 'notes', label: 'Quick Notes & Repeats', icon: <Zap className="h-3.5 w-3.5" />, count: bundle.topics.length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Exam Revision Hub</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Consolidated definitions, KaTeX formulas, step-by-step algorithms, comparison tables, key diagrams, and quick notes distilled exclusively from {subject.name} PYQs ({subject.examYears.join('–')}).
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                tab === t.id ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* TAB 1: DEFINITIONS */}
      {tab === 'definitions' && (
        <div className="grid gap-3 md:grid-cols-2">
          {allDefinitions.map((d, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    <RichText text={d.term} />
                  </span>
                  <Link
                    to={`/subjects/${subject.id}/topics/${d.topicId}`}
                    className="font-mono text-[11px] font-semibold text-blue-600 hover:underline dark:text-blue-400 shrink-0"
                  >
                    {d.topicCode} →
                  </Link>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <RichText text={d.definition} />
                </p>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1">
                {d.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: FORMULAS */}
      {tab === 'formulas' && (
        <div className="grid gap-4">
          {allFormulas.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  <RichText text={f.name} />
                </h3>
                <Link
                  to={`/subjects/${subject.id}/topics/${f.topicId}`}
                  className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  Topic {f.topicCode}: {f.topicTitle} →
                </Link>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 overflow-x-auto dark:border-slate-800 dark:bg-slate-950/50">
                <MathBlock latex={f.latex} displayMode={true} />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <RichText text={f.meaning} />
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: ALGORITHMS */}
      {tab === 'algorithms' && (
        <div className="space-y-4">
          {allAlgorithms.map(({ algo, topicId, topicCode, topicTitle }) => (
            <div
              key={topicId}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{algo.name}</h3>
                <Link
                  to={`/subjects/${subject.id}/topics/${topicId}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  {topicCode} {topicTitle} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {algo.steps.map((s, si) => (
                  <li key={si}>
                    <RichText text={s.text} />
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: COMPARISONS */}
      {tab === 'comparisons' && (
        <div className="space-y-4">
          {allComparisons.map((c, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  <RichText text={c.heading} />
                </h3>
                <Link
                  to={`/subjects/${subject.id}/topics/${c.topicId}`}
                  className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Topic {c.topicCode} →
                </Link>
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800">
                    <tr>
                      {c.table.headers.map((h, hi) => (
                        <th key={hi} className="px-3 py-2 font-bold">
                          <RichText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {c.table.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((cell, ci) => (
                          <td key={ci} className="px-3 py-2 text-slate-700 dark:text-slate-300">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: KEY DIAGRAMS */}
      {tab === 'diagrams' && (
        <div className="space-y-6">
          {keyDiagrams.map((d) => (
            <div
              key={d.visualId + d.topicId}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{d.title}</h3>
                <Link
                  to={`/subjects/${subject.id}/topics/${d.topicId}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Full Topic Page <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <SubjectVisual visualId={d.visualId} />
            </div>
          ))}
        </div>
      )}

      {/* TAB 6: QUICK NOTES & FREQUENTLY REPEATED */}
      {tab === 'notes' && (
        <div className="space-y-6">
          {bundle.repeatedGroups.length > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 space-y-3 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
                <Repeat className="h-4 w-4" /> Top Repeated Concepts (3+ Appearances)
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {bundle.repeatedGroups
                  .filter((g) => g.questionIds.length >= 3)
                  .map((g) => {
                    const t = getTopicById(bundle, g.topicId);
                    return (
                      <Link
                        key={g.id}
                        to={`/subjects/${subject.id}/topics/${g.topicId}`}
                        className="flex items-center justify-between rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-left text-xs hover:border-blue-400 dark:border-amber-900/60 dark:bg-slate-900"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {g.conceptTitle}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {g.questionIds.length} PYQs • Topic {t?.code}
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      </Link>
                    );
                  })}
              </div>
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {bundle.topics.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {t.code} {t.title}
                  </span>
                  <Link
                    to={`/subjects/${subject.id}/topics/${t.id}`}
                    className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400 shrink-0"
                  >
                    Study →
                  </Link>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {t.quickRevisionNotes.map((n, ni) => (
                    <li key={ni}>
                      <RichText text={n} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
