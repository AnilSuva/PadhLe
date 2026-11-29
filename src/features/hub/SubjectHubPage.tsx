import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  Search,
} from 'lucide-react';
import { SUBJECT_REGISTRY } from '../../subjects/registry';
import { ACCENT_STYLES } from '../../lib/subjectHelpers';
import { loadSubjectProgress } from '../../lib/storage';
import { SubjectIcon } from '../../components/ui/SubjectIcon';

export const SubjectHubPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'coming-soon'>('all');

  const availableSubjects = SUBJECT_REGISTRY.filter((s) => s.status === 'available');
  const totalChapters = availableSubjects.reduce((sum, s) => sum + s.stats.chapters, 0);
  const totalTopics = availableSubjects.reduce((sum, s) => sum + s.stats.topics, 0);
  const totalQuestions = availableSubjects.reduce((sum, s) => sum + s.stats.questions, 0);

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SUBJECT_REGISTRY.filter((sub) => {
      if (statusFilter !== 'all' && sub.status !== statusFilter) return false;
      if (!q) return true;
      return (
        sub.name.toLowerCase().includes(q) ||
        sub.code.toLowerCase().includes(q) ||
        sub.shortCode.toLowerCase().includes(q) ||
        sub.shortDescription.toLowerCase().includes(q) ||
        `sem ${sub.semester}`.includes(q) ||
        `semester ${sub.semester}`.includes(q)
      );
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-8">
      {/* Platform Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/50 p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Gujarat Technological University • BE Engineering</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              GTU PYQ Interactive Study Hub
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              Select a subject below to explore syllabus-aligned study notes, interactive algorithm visualizations, repeated-question analytics, and mark-calibrated model answers built strictly from official GTU previous year papers.
            </p>
          </div>

          {availableSubjects[0] && (
            <Link
              to={`/subjects/${availableSubjects[0].id}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 transition"
            >
              Open {availableSubjects[0].name} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Platform Summary Bar */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200/80 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Available Subjects</span>
              <GraduationCap className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {availableSubjects.length}
              {SUBJECT_REGISTRY.length > availableSubjects.length && (
                <span className="text-xs font-medium text-slate-400">
                  {' '}
                  / {SUBJECT_REGISTRY.length} registered
                </span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Chapters Covered</span>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {totalChapters}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Exam-Relevant Topics</span>
              <Layers className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {totalTopics}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>PYQs Analyzed</span>
              <FileText className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {totalQuestions}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subjects by name, GTU code (e.g., 3171615), or semester..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {SUBJECT_REGISTRY.length > availableSubjects.length && (
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              {(['all', 'available', 'coming-soon'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    statusFilter === status
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  {status === 'all'
                    ? `All (${SUBJECT_REGISTRY.length})`
                    : status === 'available'
                    ? `Available (${availableSubjects.length})`
                    : `Upcoming (${SUBJECT_REGISTRY.length - availableSubjects.length})`}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Subject Cards Grid */}
        {filteredSubjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
            No subjects match "{search}".
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((sub) => {
              const accent = ACCENT_STYLES[sub.accentColor];
              const isAvailable = sub.status === 'available';
              const progress = isAvailable ? loadSubjectProgress(sub.id) : null;
              const studiedCount = progress?.studiedTopicIds.length ?? 0;
              const progressPct =
                isAvailable && sub.stats.topics > 0
                  ? Math.round((studiedCount / sub.stats.topics) * 100)
                  : 0;

              const cardContent = (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent.iconBox} text-white shadow-xs`}
                        >
                          <SubjectIcon name={sub.icon} className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                              GTU {sub.code}
                            </span>
                            <span className="text-slate-300 dark:text-slate-600">•</span>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              Sem {sub.semester} ({sub.courseType})
                            </span>
                          </div>
                          <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                            {sub.name}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      {isAvailable ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Available Now
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                          <Clock className="h-3 w-3" /> Coming Soon
                        </span>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {sub.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    {isAvailable ? (
                      <>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-lg bg-slate-50 px-2 py-1.5 dark:bg-slate-800/60">
                            <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                              {sub.stats.chapters}
                            </div>
                            <div className="text-[10px] font-medium text-slate-500">Chapters</div>
                          </div>
                          <div className="rounded-lg bg-slate-50 px-2 py-1.5 dark:bg-slate-800/60">
                            <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                              {sub.stats.topics}
                            </div>
                            <div className="text-[10px] font-medium text-slate-500">Topics</div>
                          </div>
                          <div className="rounded-lg bg-slate-50 px-2 py-1.5 dark:bg-slate-800/60">
                            <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                              {sub.stats.questions}
                            </div>
                            <div className="text-[10px] font-medium text-slate-500">PYQs</div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                            <span className="text-slate-500">
                              Your Progress ({studiedCount}/{sub.stats.topics})
                            </span>
                            <span className="font-mono text-blue-600 dark:text-blue-400">
                              {progressPct}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              style={{ width: `${progressPct}%` }}
                              className={`h-full rounded-full bg-gradient-to-r ${accent.progressBar} transition-all`}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                          <span>Papers: {sub.examYears.join(', ')}</span>
                          <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                            Start Studying <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                        <span>Syllabus &amp; PYQs scheduled</span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                          Not yet active
                        </span>
                      </div>
                    )}
                  </div>
                </>
              );

              if (isAvailable) {
                return (
                  <Link
                    key={sub.id}
                    to={`/subjects/${sub.id}`}
                    className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${accent.borderHover}`}
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={sub.id}
                  aria-disabled="true"
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/75 p-5 opacity-80 dark:border-slate-800/80 dark:bg-slate-900/60"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
