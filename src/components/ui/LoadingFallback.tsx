import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC<{ label?: string }> = ({
  label = 'Loading study content...',
}) => (
  <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-slate-500 dark:border-slate-800 dark:bg-slate-900">
    <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);
