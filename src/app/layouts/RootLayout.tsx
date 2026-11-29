import React, { useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { usePreferences } from '../../hooks/usePreferences';
import { ThemeToggle } from '../../components/navigation/ThemeToggle';

export const RootLayout: React.FC = () => {
  const { darkMode, toggleDarkMode } = usePreferences();

  useEffect(() => {
    document.title = 'GTU Engineering Study Hub — PYQ Interactive Platform';
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overscroll-none">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-xs">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                GTU Study Hub
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                PYQ-Driven Engineering Platform
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              Gujarat Technological University
            </span>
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

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/70">
        GTU Engineering Study Hub • Syllabus-mapped PYQ notes, interactive visualizations &amp; model answers.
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
