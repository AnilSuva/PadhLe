import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Repeat,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { useSubject } from '../../subjects/context';
import { getQuestionsForChapter, getTopicById, getTopicsForChapter } from '../../lib/subjectHelpers';

export const SubjectDashboardPage: React.FC = () => {
  const { subject, bundle, studiedTopicIds, recentTopicIds } = useSubject();

  const yearCounts = subject.examYears.map((yr) => ({
    year: yr,
    count: bundle.questions.filter((q) => q.year === yr).length,
  }));

  const studiedSet = new Set(studiedTopicIds);
  const totalTopics = bundle.topics.length;
  const progressPct = totalTopics > 0 ? Math.round((studiedSet.size / totalTopics) * 100) : 0;
  const flaggedTopics = bundle.topics.filter((t) => t.needsManualReview);
  const highYieldIds =
    subject.highYieldTopicIds && subject.highYieldTopicIds.length > 0
      ? subject.highYieldTopicIds
      : bundle.topics.slice(0, 6).map((t) => t.id);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/50 p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              <span>
                GTU Engineering • BE Semester {subject.semester} ({subject.courseType})
              </span>
              <span className="font-mono">Code: {subject.code}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {subject.name}
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              Exam-focused interactive study hub built strictly from the official GTU syllabus and every single question from the{' '}
              <strong>{subject.examYears.join(', ')}</strong> question papers. Zero fluff—only topics actually tested in the exams.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              to={`/subjects/${subject.id}/chapters`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 transition"
            >
              Browse Chapters <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={`/subjects/${subject.id}/revision`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Sparkles className="h-4 w-4 text-amber-500" /> Quick Revision
            </Link>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-6 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-slate-600 dark:text-slate-300">
              Overall Exam-Relevant Topic Progress ({studiedSet.size} / {totalTopics} Topics Mastered)
            </span>
            <span className="font-mono text-blue-600 dark:text-blue-400">{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Syllabus Chapters Covered</span>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {bundle.chapters.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">All active syllabus units with PYQs</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Exam-Relevant Topics</span>
            <Layers className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalTopics}
          </div>
          <div className="mt-1 text-xs text-slate-500">Unasked syllabus topics filtered out</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Questions Analysed</span>
            <FileText className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {bundle.questions.length}
          </div>
          <div className="mt-1 flex flex-wrap gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            {yearCounts.map((yc, idx) => (
              <React.Fragment key={yc.year}>
                {idx > 0 && <span>•</span>}
                <span>
                  {yc.year}: {yc.count}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <Link
          to={`/subjects/${subject.id}/repeated`}
          className="block rounded-xl border border-slate-200 bg-white p-4 hover:border-amber-300 transition dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-800"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Repeated Question Clusters</span>
            <Repeat className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {bundle.repeatedGroups.length}
          </div>
          <div className="mt-1 text-xs text-amber-700 dark:text-amber-400 font-medium">
            {bundle.repeatedGroups.filter((g) => g.matchType === 'exact').length} exact •{' '}
            {bundle.repeatedGroups.filter((g) => g.matchType === 'conceptual').length} conceptual →
          </div>
        </Link>
      </div>

      {/* Chapter-wise Progress & Recently Studied */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Chapter-Wise Study Progress
            </h2>
            <Link
              to={`/subjects/${subject.id}/chapters`}
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              View All Chapters
            </Link>
          </div>
          <div className="space-y-3">
            {bundle.chapters.map((ch) => {
              const chTopics = getTopicsForChapter(bundle, ch.id);
              const chQuestions = getQuestionsForChapter(bundle, ch.id);
              const done = chTopics.filter((t) => studiedSet.has(t.id)).length;
              const pct = chTopics.length ? Math.round((done / chTopics.length) * 100) : 0;
              return (
                <Link
                  key={ch.id}
                  to={`/subjects/${subject.id}/chapters/${ch.id}`}
                  className="block w-full text-left rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 hover:border-blue-300 hover:bg-blue-50/30 transition dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Chapter {ch.number}: {ch.title}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{chTopics.length} Topics</span>
                      <span>•</span>
                      <span>{chQuestions.length} PYQs</span>
                      <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{pct}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-blue-600 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {/* Recently Studied */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-slate-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Recently Studied</h2>
            </div>
            {recentTopicIds.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                No topics opened yet. Pick any chapter or jump straight into high-yield topics below!
              </p>
            ) : (
              <div className="space-y-2">
                {recentTopicIds.slice(0, 5).map((tid) => {
                  const t = getTopicById(bundle, tid);
                  if (!t) return null;
                  return (
                    <Link
                      key={tid}
                      to={`/subjects/${subject.id}/topics/${tid}`}
                      className="w-full flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-left text-xs hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {t.code} {t.title}
                      </span>
                      {studiedSet.has(tid) && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Must-Study High-Frequency Topics
              </div>
              <div className="flex flex-wrap gap-1.5">
                {highYieldIds.map((tid) => {
                  const t = getTopicById(bundle, tid);
                  if (!t) return null;
                  return (
                    <Link
                      key={tid}
                      to={`/subjects/${subject.id}/topics/${tid}`}
                      className="rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300"
                    >
                      {t.code} {t.title.split('(')[0].split('&')[0].trim()}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Syllabus Review Transparency Box */}
          {flaggedTopics.length > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300 mb-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Syllabus Mapping &amp; Review Notes ({flaggedTopics.length} Flagged)
              </div>
              <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-200/80 mb-2">
                {subject.syllabusNote ||
                  'Topics flagged for syllabus review are listed transparently below:'}
              </p>
              <ul className="space-y-1 text-[11px] text-amber-900/80 dark:text-amber-200/75 list-disc pl-4">
                {flaggedTopics.map((ft) => (
                  <li key={ft.id}>
                    <Link
                      to={`/subjects/${subject.id}/topics/${ft.id}`}
                      className="font-semibold underline text-left"
                    >
                      {ft.code} {ft.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
