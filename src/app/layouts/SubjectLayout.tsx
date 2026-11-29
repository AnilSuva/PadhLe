import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Repeat,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { SubjectContentBundle } from '../../types';
import { getSubjectById } from '../../subjects/registry';
import { SubjectProvider } from '../../subjects/context';
import { usePreferences } from '../../hooks/usePreferences';
import { useSubjectProgress } from '../../hooks/useSubjectProgress';
import { ACCENT_STYLES } from '../../lib/subjectHelpers';
import { ThemeToggle } from '../../components/navigation/ThemeToggle';
import { QuickSearchModal } from '../../components/navigation/QuickSearchModal';
import { LoadingFallback } from '../../components/ui/LoadingFallback';
import { NotFoundState } from '../../components/ui/NotFoundState';

export const SubjectLayout: React.FC = () => {
  const { darkMode, toggleDarkMode } = usePreferences();
  const { subjectId } = useParams<{ subjectId: string }>();
  const location = useLocation();
  const subject = getSubjectById(subjectId);

  const [bundle, setBundle] = useState<SubjectContentBundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const topBarRef = useRef<HTMLDivElement | null>(null);

  // Measure actual sticky header bar height dynamically for accurate section scroll offset
  useEffect(() => {
    const updateOffset = () => {
      const headerHeight = topBarRef.current?.getBoundingClientRect().height ?? 64;
      const offsetPx = Math.ceil(headerHeight) + 16;
      document.documentElement.style.setProperty('--section-scroll-offset', `${offsetPx}px`);
    };

    updateOffset();
    const el = topBarRef.current;
    let observer: ResizeObserver | undefined;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateOffset);
      observer.observe(el);
    }
    window.addEventListener('resize', updateOffset);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateOffset);
    };
  }, [bundle, subject?.id]);

  const { studiedTopicIds, recentTopicIds, toggleStudied, markRecent } = useSubjectProgress(
    subject?.id || 'unknown'
  );

  // Lazy-load the subject bundle whenever subjectId changes
  useEffect(() => {
    let active = true;
    setBundle(null);
    setLoadError(null);
    setMobileMenuOpen(false);
    setQuickSearchOpen(false);

    if (!subject || subject.status !== 'available' || !subject.loadContent) {
      return () => {
        active = false;
      };
    }

    subject
      .loadContent()
      .then((loaded) => {
        if (active) setBundle(loaded);
      })
      .catch((err) => {
        if (active) setLoadError(err instanceof Error ? err.message : 'Failed to load subject.');
      });

    return () => {
      active = false;
    };
  }, [subject]);

  // Update document title dynamically
  useEffect(() => {
    if (subject) {
      document.title = `GTU ${subject.name} (${subject.code}) — PYQ Interactive Study Guide`;
    } else {
      document.title = 'Subject Not Found — GTU Study Hub';
    }
  }, [subject]);

  // Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setQuickSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Shared outer header for error / coming-soon states
  const renderSimpleHeader = () => (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All GTU Subjects
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="https://www.anilsuva.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            dev.
          </a>
          <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
        </div>
      </div>
    </header>
  );

  // Unknown subject ID
  if (!subject) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overscroll-none">
        {renderSimpleHeader()}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
          <NotFoundState
            title="Subject Not Found"
            description={`No GTU subject matches "${subjectId}". Select an available subject from the GTU Study Hub.`}
            backTo="/"
            backLabel="Back to Subject Selection"
          />
        </main>
      </div>
    );
  }

  // Upcoming / unavailable subject
  if (subject.status !== 'available' || !subject.loadContent) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overscroll-none">
        {renderSimpleHeader()}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
          <NotFoundState
            variant="coming-soon"
            title={`${subject.name} (GTU ${subject.code}) — Coming Soon`}
            description={`Syllabus and previous-year question packs for Semester ${subject.semester} ${subject.name} are scheduled next. Meanwhile, Data Compression is 100% ready for exam preparation.`}
            backTo="/"
            backLabel="All GTU Subjects"
            secondaryTo="/subjects/data-compression"
            secondaryLabel="Open Data Compression"
          />
        </main>
      </div>
    );
  }

  const accent = ACCENT_STYLES[subject.accentColor];
  const basePath = `/subjects/${subject.id}`;
  const isTopicsOrChapters =
    location.pathname.startsWith(`${basePath}/chapters`) ||
    location.pathname.startsWith(`${basePath}/topics`);

  const navItems = [
    { to: basePath, label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
    {
      to: `${basePath}/chapters`,
      label: 'Chapters',
      icon: <BookOpen className="h-4 w-4" />,
      forceActive: isTopicsOrChapters,
    },
    { to: `${basePath}/questions`, label: 'All Questions', icon: <FileText className="h-4 w-4" /> },
    { to: `${basePath}/repeated`, label: 'Repeated', icon: <Repeat className="h-4 w-4" /> },
    { to: `${basePath}/revision`, label: 'Revision', icon: <Sparkles className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overscroll-none">
      {/* Sticky Subject Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div
          ref={topBarRef}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-4 py-3 sm:px-6"
        >
          {/* Left: Back to Hub + Subject Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <Link
              to="/"
              title="Back to all GTU subjects"
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="hidden xl:inline">Subjects</span>
            </Link>

            <Link to={basePath} className="flex items-center gap-2.5 text-left min-w-0">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent.iconBox} font-mono text-xs font-extrabold text-white shadow-xs`}
              >
                {subject.shortCode}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight truncate">
                  {subject.name}
                </div>
                <div className="text-[11px] font-medium text-slate-500 truncate">
                  GTU {subject.code} • Sem {subject.semester}
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const active = item.forceActive ?? isActive;
                  return `inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 lg:px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-800 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`;
                }}
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {bundle && (
              <button
                type="button"
                onClick={() => setQuickSearchOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-2.5 lg:px-3 py-1.5 text-xs font-medium text-slate-500 hover:border-slate-300 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden lg:inline">Jump to topic...</span>
                <kbd className="hidden xl:inline rounded bg-white px-1.5 py-0.5 font-mono text-[10px] border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                  Ctrl K
                </kbd>
              </button>
            )}

            <a
              href="https://www.anilsuva.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
            >
              dev.
            </a>

            <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden rounded-xl border border-slate-200 bg-white p-2 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 dark:border-slate-800 dark:bg-slate-950">
            <Link
              to="/"
              className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Switch Subject (All GTU Subjects)
            </Link>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const active = item.forceActive ?? isActive;
                  return `w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                    active
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`;
                }}
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <a
                href="https://www.anilsuva.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400"
              >
                connect dev. ↗
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {loadError ? (
          <NotFoundState
            title="Failed to Load Subject"
            description={loadError}
            backTo="/"
            backLabel="Back to All Subjects"
          />
        ) : !bundle ? (
          <LoadingFallback label={`Loading ${subject.name} study module...`} />
        ) : (
          <SubjectProvider
            value={{
              subject,
              bundle,
              studiedTopicIds,
              recentTopicIds,
              toggleStudied,
              markRecent,
            }}
          >
            <Outlet />
            <QuickSearchModal
              open={quickSearchOpen}
              onClose={() => setQuickSearchOpen(false)}
            />
          </SubjectProvider>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/70 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/70">
        GTU BE Semester {subject.semester} • Subject: {subject.name} ({subject.code}) • Compiled strictly from official syllabus &amp;{' '}
        {subject.examYears.join(', ')} PYQs ({bundle?.questions.length ?? subject.stats.questions}{' '}
        questions mapped).
        <span className="mx-2">•</span>
        <a
          href="https://www.anilsuva.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
        >
          connect dev.
        </a>
      </footer>
    </div>
  );
};
