import React, { useCallback, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  FunctionSquare,
  Lightbulb,
  ListChecks,
  Eye,
  GraduationCap,
  AlertCircle,
} from 'lucide-react';
import { useSubject } from '../../subjects/context';
import {
  getChapterById,
  getQuestionsForTopic,
  getRepeatedGroupsForTopic,
  getTopicById,
} from '../../lib/subjectHelpers';
import { MathBlock, RichText } from '../../components/ui/MathText';
import { SubjectVisual } from '../../components/study/SubjectVisual';
import { QuestionCard } from '../../components/study/QuestionCard';
import { NotFoundState } from '../../components/ui/NotFoundState';

export const TopicStudyPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const location = useLocation();
  const { subject, bundle, studiedTopicIds, toggleStudied, markRecent } = useSubject();

  const topic = topicId ? getTopicById(bundle, topicId) : undefined;

  const scrollToSection = useCallback((sectionId: string, updateHash = true) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (updateHash && window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  useEffect(() => {
    if (!topic) return;
    markRecent(topic.id);

    const hashId = location.hash ? location.hash.slice(1) : '';
    if (hashId) {
      const rafId = window.requestAnimationFrame(() => {
        scrollToSection(hashId, false);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic?.id, location.hash, markRecent, scrollToSection]);

  if (!topic) {
    return (
      <NotFoundState
        title="Topic Not Found"
        description={`Topic "${topicId}" was not found in ${subject.name} (GTU ${subject.code}).`}
        backTo={`/subjects/${subject.id}/chapters`}
        backLabel="Browse Chapters"
        secondaryTo={`/subjects/${subject.id}`}
        secondaryLabel={`${subject.name} Dashboard`}
      />
    );
  }

  const chapter = getChapterById(bundle, topic.chapterId);
  const questions = getQuestionsForTopic(bundle, topic.id);
  const repeatedGroups = getRepeatedGroupsForTopic(bundle, topic.id);
  const isStudied = studiedTopicIds.includes(topic.id);

  const curIdx = bundle.topics.findIndex((t) => t.id === topic.id);
  const prevTopic = curIdx > 0 ? bundle.topics[curIdx - 1] : null;
  const nextTopic = curIdx < bundle.topics.length - 1 ? bundle.topics[curIdx + 1] : null;

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {chapter && (
            <Link
              to={`/subjects/${subject.id}/chapters/${chapter.id}`}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Ch. {chapter.number}: {chapter.title}
            </Link>
          )}
          <span className="text-slate-400">/</span>
          <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
            Topic {topic.code}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleStudied(topic.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
            isStudied
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isStudied ? 'Marked as Studied' : 'Mark Topic Studied'}
        </button>
      </div>

      {/* Topic Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <span className="rounded-md bg-blue-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
            Topic {topic.code}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {topic.syllabusRef}
          </span>
          <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            {questions.length} Exam {questions.length === 1 ? 'Question' : 'Questions'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {topic.title}
        </h1>

        {topic.needsManualReview && topic.reviewNote && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{topic.reviewNote}</span>
          </div>
        )}

        {/* Section Jump Pills */}
        <nav
          aria-label="Topic sections"
          className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800"
        >
          <a
            href="#sec-intro"
            onClick={(e) => handleSectionLinkClick(e, 'sec-intro')}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
          >
            A. Introduction
          </a>
          <a
            href="#sec-defs"
            onClick={(e) => handleSectionLinkClick(e, 'sec-defs')}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
          >
            B. Definitions
          </a>
          <a
            href="#sec-theory"
            onClick={(e) => handleSectionLinkClick(e, 'sec-theory')}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
          >
            C. Theory
          </a>
          {topic.formulas.length > 0 && (
            <a
              href="#sec-formulas"
              onClick={(e) => handleSectionLinkClick(e, 'sec-formulas')}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
            >
              D. Formulas
            </a>
          )}
          {topic.algorithm && (
            <a
              href="#sec-algo"
              onClick={(e) => handleSectionLinkClick(e, 'sec-algo')}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"
            >
              E. Algorithm
            </a>
          )}
          {bundle.VisualRenderer && (
            <a
              href="#sec-visual"
              onClick={(e) => handleSectionLinkClick(e, 'sec-visual')}
              className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
            >
              F. Interactive Visual
            </a>
          )}
          <a
            href="#sec-pyqs"
            onClick={(e) => handleSectionLinkClick(e, 'sec-pyqs')}
            className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
          >
            GTU PYQs ({questions.length})
          </a>
        </nav>
      </div>

      {/* A. Topic Introduction */}
      <section id="sec-intro" className="study-section rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
          <Lightbulb className="h-5 w-5" />
          <h2 className="text-lg font-bold">A. Topic Introduction</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">What It Is</div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <RichText text={topic.introduction.whatItIs} />
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Purpose &amp; Exam Relevance</div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <RichText text={topic.introduction.purpose} />
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Why Important in {subject.name}
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <RichText text={topic.introduction.whyInCompression} />
            </p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">
              Simple Beginner Intuition
            </div>
            <p className="text-sm leading-relaxed text-indigo-950 dark:text-indigo-100">
              <RichText text={topic.introduction.beginnerAnalogy} />
            </p>
          </div>
        </div>
      </section>

      {/* B. Important Definitions */}
      <section id="sec-defs" className="study-section rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <BookOpen className="h-5 w-5" />
          <h2 className="text-lg font-bold">B. Important Definitions (GTU Exam-Ready)</h2>
        </div>

        <div className="grid gap-3">
          {topic.definitions.map((def) => (
            <div
              key={def.term}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                <RichText text={def.term} />
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                <RichText text={def.definition} />
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="text-[11px] font-semibold text-slate-400 mr-1">Keywords:</span>
                {def.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* C. Detailed Theory */}
      <section id="sec-theory" className="study-section rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
          <ListChecks className="h-5 w-5" />
          <h2 className="text-lg font-bold">C. Detailed Theory</h2>
        </div>

        {topic.theory.map((sec, idx) => (
          <div key={idx} className="space-y-2.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              <RichText text={sec.heading} />
            </h3>
            {sec.paragraphs?.map((p, pi) => (
              <p key={pi} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <RichText text={p} />
              </p>
            ))}
            {sec.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {sec.bullets.map((b, bi) => (
                  <li key={bi}>
                    <RichText text={b} />
                  </li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    <tr>
                      {sec.table.headers.map((h, hi) => (
                        <th key={hi} className="px-3.5 py-2.5 font-bold">
                          <RichText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {sec.table.rows.map((r, ri) => (
                      <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                        {r.map((cell, ci) => (
                          <td key={ci} className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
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
      </section>

      {/* D. Formulas and Mathematical Concepts */}
      {topic.formulas.length > 0 && (
        <section id="sec-formulas" className="study-section rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400">
            <FunctionSquare className="h-5 w-5" />
            <h2 className="text-lg font-bold">D. Formulas &amp; Mathematical Concepts</h2>
          </div>

          {topic.formulas.map((f, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-800/40">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                <RichText text={f.name} />
              </h3>
              <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 overflow-x-auto dark:border-slate-700 dark:bg-slate-900">
                <MathBlock latex={f.latex} displayMode={true} />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {f.variables.map((v, vi) => (
                  <div key={vi} className="flex items-baseline gap-2 rounded-lg bg-white px-3 py-1.5 text-xs border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                    <span className="font-bold text-purple-700 dark:text-purple-300 shrink-0">
                      <MathBlock latex={v.symbol} displayMode={false} />
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      — <RichText text={v.meaning} />
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Meaning:</strong> <RichText text={f.meaning} />
              </p>

              {f.example && (
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 space-y-1.5 dark:border-blue-900/50 dark:bg-blue-950/30">
                  <div className="text-xs font-bold text-blue-900 dark:text-blue-200">
                    Solved Example: <RichText text={f.example.problem} />
                  </div>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-blue-950/90 dark:text-blue-100/90">
                    {f.example.steps.map((st, si) => (
                      <li key={si}>
                        <RichText text={st} />
                      </li>
                    ))}
                  </ol>
                  <div className="pt-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Result: <RichText text={f.example.result} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* E. Algorithms and Working Procedures */}
      {topic.algorithm && (
        <section id="sec-algo" className="study-section rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Cpu className="h-5 w-5" />
            <h2 className="text-lg font-bold">E. Algorithms &amp; Working Procedures</h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-800/40">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{topic.algorithm.name}</h3>
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              <div className="rounded-lg bg-white p-2.5 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
                <strong className="text-slate-500 block mb-0.5">INPUT</strong>
                <RichText text={topic.algorithm.input} />
              </div>
              <div className="rounded-lg bg-white p-2.5 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
                <strong className="text-slate-500 block mb-0.5">EXPECTED OUTPUT</strong>
                <RichText text={topic.algorithm.output} />
              </div>
            </div>

            <div className="space-y-2">
              {topic.algorithm.steps.map((st, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 rounded-lg p-2.5 text-sm ${
                    st.examImportant
                      ? 'border border-amber-200 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20'
                      : 'bg-white dark:bg-slate-900'
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                    {idx + 1}
                  </span>
                  <div className="flex-1 text-slate-800 dark:text-slate-200">
                    <RichText text={st.text} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Worked Example: <RichText text={topic.algorithm.workedExample.title} />
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs text-emerald-950/90 dark:text-emerald-100/90">
                {topic.algorithm.workedExample.steps.map((st, si) => (
                  <li key={si}>
                    <RichText text={st} />
                  </li>
                ))}
              </ul>
              <div className="pt-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                Output: <RichText text={topic.algorithm.workedExample.result} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* F. Visual Explanations */}
      {bundle.VisualRenderer && (
        <section id="sec-visual" className="study-section rounded-2xl border border-blue-200 bg-white p-6 space-y-4 shadow-2xs dark:border-blue-900/60 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
              <Eye className="h-5 w-5" />
              <h2 className="text-lg font-bold">F. Visual Explanation — {topic.visualTitle}</h2>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              Interactive Diagram
            </span>
          </div>

          <SubjectVisual visualId={topic.visualId} />
        </section>
      )}

      {/* Quick Revision Box */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white dark:border-slate-700">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
          Last-Minute Exam Revision Takeaways
        </div>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-200">
          {topic.quickRevisionNotes.map((n, i) => (
            <li key={i}>
              <RichText text={n} />
            </li>
          ))}
        </ul>
      </div>

      {/* GTU PREVIOUS YEAR QUESTIONS SECTION */}
      <section id="sec-pyqs" className="study-section space-y-4 pt-4 border-t-2 border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-6 w-6 text-rose-600" />
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                GTU PREVIOUS YEAR QUESTIONS
              </h2>
              <p className="text-xs text-slate-500">
                Complete mark-calibrated model answers for all {questions.length} appearances of this topic ({subject.examYears.join(', ')}).
              </p>
            </div>
          </div>

          {repeatedGroups.length > 0 && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              High-Frequency Topic (
              {repeatedGroups.map((g) => (g.matchType === 'exact' ? 'Exact Repeat' : 'Concept Repeat')).join(', ')})
            </span>
          )}
        </div>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={`QUESTION ${idx + 1}`}
              defaultOpen={idx === 0}
              showTopicLink={false}
            />
          ))}
        </div>
      </section>

      {/* Prev / Next Topic Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevTopic ? (
          <Link
            to={`/subjects/${subject.id}/topics/${prevTopic.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" /> Previous: {prevTopic.code} {prevTopic.title}
          </Link>
        ) : (
          <div />
        )}
        {nextTopic && (
          <Link
            to={`/subjects/${subject.id}/topics/${nextTopic.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Next: {nextTopic.code} {nextTopic.title} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
};
