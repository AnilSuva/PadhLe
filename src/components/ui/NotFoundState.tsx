import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Clock } from 'lucide-react';

interface NotFoundStateProps {
  variant?: 'not-found' | 'coming-soon';
  title: string;
  description: string;
  backTo: string;
  backLabel: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}

export const NotFoundState: React.FC<NotFoundStateProps> = ({
  variant = 'not-found',
  title,
  description,
  backTo,
  backLabel,
  secondaryTo,
  secondaryLabel,
}) => (
  <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-900">
    <div
      className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${
        variant === 'coming-soon'
          ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
          : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300'
      }`}
    >
      {variant === 'coming-soon' ? (
        <Clock className="h-6 w-6" />
      ) : (
        <AlertTriangle className="h-6 w-6" />
      )}
    </div>
    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      <Link
        to={backTo}
        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {backLabel}
      </Link>
      {secondaryTo && secondaryLabel && (
        <Link
          to={secondaryTo}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {secondaryLabel}
        </Link>
      )}
    </div>
  </div>
);
