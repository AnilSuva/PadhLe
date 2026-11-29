import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSubject } from '../../subjects/context';
import {
  getChapterById,
  getQuestionsForChapter,
  getQuestionsForTopic,
  getTopicsForChapter,
} from '../../lib/subjectHelpers';
import { RichText } from '../../components/ui/MathText';
import { NotFoundState } from '../../components/ui/NotFoundState';

export const ChaptersPage: React.FC = () => {
  const { chapterId } = useParams<{ chapterId?: string }>();
  const { subject, bundle, studiedTopicIds, toggleStudied } = useSubject();
  const studiedSet = new Set(studiedTopicIds);

  // =========================================================
  // TOPIC SELECTION VIEW (/subjects/:subjectId/chapters/:chapterId)
  // =========================================================
  if (chapterId) {
    const chapter = getChapterById(bundle, chapterId);
    if (!chapter) {
      return (
        <NotFoundState
          title="Chapter Not Found"
          description={`Chapter "${chapterId}" does not exist in ${subject.name} (GTU ${subject.code}).`}
          backTo={`/subjects/${subject.id}/chapters`}
          backLabel="Back to All Chapters"
          secondaryTo={`/subjects/${subject.id}`}
          secondaryLabel={`${subject.name} Dashboard`}
        />
      );
    }

    const topics = getTopicsForChapter(bundle, chapter.id);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/subjects/${subject.id}/chapters`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Chapters
          </Link>
          <span className="text-xs text-slate-400">/</span>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Chapter {chapter.number}: {chapter.title}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              Chapter {chapter.number}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Official Syllabus Hours: {chapter.hours} Hrs
            </span>
            {chapter.syllabusTitle !== chapter.title && (
              <span className="text-[11px] text-slate-400">
                (Syllabus heading: “{chapter.syllabusTitle}”)
              </span>
            )}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{chapter.title}</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {chapter.overview}
          </p>
          <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
            Showing only the {topics.length} exam-relevant topics that appeared in{' '}
            {subject.examYears.join(', ')}.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => {
            const qs = getQuestionsForTopic(bundle, topic.id);
            const years = Array.from(new Set(qs.map((q) => q.year))).sort();
            const marksList = Array.from(new Set(qs.map((q) => q.marks))).sort((a, b) => a - b);
            const isDone = studiedSet.has(topic.id);

            return (
              <div
                key={topic.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Topic {topic.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStudied(topic.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isDone ? 'Studied' : 'Mark Studied'}
                    </button>
                  </div>

                  <Link to={`/subjects/${subject.id}/topics/${topic.id}`} className="block">
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {topic.title}
                    </h2>
                  </Link>
                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                    <RichText text={topic.introduction.whatItIs} />
                  </p>

                  {topic.needsManualReview && (
                    <div className="mt-2 inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                      <AlertCircle className="h-3 w-3" /> Syllabus Review Flag
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                      {qs.length} {qs.length === 1 ? 'PYQ' : 'PYQs'}
                    </span>
                    {years.map((y) => (
                      <span
                        key={y}
                        className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-200 dark:text-slate-900"
                      >
                        {y}
                      </span>
                    ))}
                    {marksList.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        {m}M
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/subjects/${subject.id}/topics/${topic.id}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
                  >
                    Open Full Study Page &amp; Interactive Visual <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================
  // CHAPTER SELECTION VIEW (/subjects/:subjectId/chapters)
  // =========================================================
  const activeChapters = bundle.chapters.filter(
    (ch) => getTopicsForChapter(bundle, ch.id).length > 0
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Syllabus Chapters</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Select a chapter from GTU Subject{' '}
          <strong>
            {subject.code} — {subject.name}
          </strong>{' '}
          to study its exam-relevant topics from {subject.examYears.join(', ')}.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {activeChapters.map((ch) => {
          const chTopics = getTopicsForChapter(bundle, ch.id);
          const chQuestions = getQuestionsForChapter(bundle, ch.id);
          const done = chTopics.filter((t) => studiedSet.has(t.id)).length;
          const pct = chTopics.length ? Math.round((done / chTopics.length) * 100) : 0;

          return (
            <Link
              key={ch.id}
              to={`/subjects/${subject.id}/chapters/${ch.id}`}
              className="group flex flex-col justify-between text-left rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    <BookOpen className="h-3.5 w-3.5" /> Chapter {ch.number}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{ch.hours} Hrs</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {ch.title}
                </h2>
                {ch.syllabusTitle !== ch.title && (
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Syllabus title: “{ch.syllabusTitle}”
                  </div>
                )}
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {ch.overview}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5 w-full">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">
                    {chTopics.length} Exam Topics • {chQuestions.length} PYQs
                  </span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{pct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-blue-600 transition-all" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
