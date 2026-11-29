import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ExternalLink, AlertCircle, Layers } from 'lucide-react';
import type { PYQQuestion } from '../../types';
import { useSubject } from '../../subjects/context';
import { getChapterById, getTopicById } from '../../lib/subjectHelpers';
import { MathBlock, RichText } from '../ui/MathText';
import { SubjectVisual } from './SubjectVisual';

interface QuestionCardProps {
  question: PYQQuestion;
  indexLabel?: string;
  defaultOpen?: boolean;
  showTopicLink?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  indexLabel,
  defaultOpen = false,
  showTopicLink = true,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const { subject, bundle } = useSubject();
  const chapter = getChapterById(bundle, question.chapterId);

  const marksBadgeClass =
    question.marks >= 7
      ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900'
      : question.marks >= 4
      ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900';

  return (
    <div
      id={`q-${question.id}`}
      className="rounded-xl border border-slate-200 bg-white shadow-2xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {indexLabel && (
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {indexLabel}
              </span>
            )}
            <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
              {question.year}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {question.questionNumber} {question.subQuestion}
            </span>
            <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${marksBadgeClass}`}>
              {question.marks} Marks
            </span>
            {question.isMultiTopic && (
              <span className="inline-flex items-center gap-1 rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300">
                <Layers className="h-3 w-3" /> Multi-Topic
              </span>
            )}
            {question.needsManualReview && (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertCircle className="h-3 w-3" /> Syllabus Review Note
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {question.tags.map((t) => (
              <span
                key={t}
                className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100 whitespace-pre-line">
          {question.questionText}
        </div>

        {(question.displayNote || question.reviewNote) && (
          <div className="mt-2 rounded-lg bg-amber-50/70 px-3 py-1.5 text-xs text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
            {question.displayNote || question.reviewNote}
          </div>
        )}

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {chapter && <span>Ch. {chapter.number}: {chapter.title}</span>}
            {showTopicLink &&
              question.topicIds.map((tid) => {
                const topic = getTopicById(bundle, tid);
                if (!topic) return null;
                return (
                  <Link
                    key={tid}
                    to={`/subjects/${subject.id}/topics/${tid}`}
                    className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 font-medium text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/60"
                  >
                    Study {topic.code}: {topic.title}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                );
              })}
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {open ? 'Hide Model Answer' : 'View Model Answer'}
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              GTU Exam Model Answer
            </span>
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
              {question.modelAnswer.summaryBadge}
            </span>
          </div>

          {question.modelAnswer.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                <RichText text={sec.heading} />
              </h4>

              {sec.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <RichText text={p} />
                </p>
              ))}

              {sec.latexLines && (
                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 overflow-x-auto dark:border-slate-800 dark:bg-slate-900">
                  {sec.latexLines.map((l, lIdx) => (
                    <MathBlock key={lIdx} latex={l} displayMode={true} />
                  ))}
                </div>
              )}

              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <tr>
                        {sec.table.headers.map((h, hi) => (
                          <th key={hi} className="px-3 py-2 font-semibold">
                            <RichText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-3 py-2 text-slate-700 dark:text-slate-300">
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}

          {question.modelAnswer.inlineVisualId && (
            <div className="pt-2">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Interactive Diagram / Verification Tool
              </div>
              <SubjectVisual visualId={question.modelAnswer.inlineVisualId} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
