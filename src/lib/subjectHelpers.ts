import type {
  Chapter,
  PYQQuestion,
  RepeatedQuestionGroup,
  SubjectAccentColor,
  SubjectContentBundle,
  Topic,
} from '../types';

export function getTopicById(bundle: SubjectContentBundle, topicId: string): Topic | undefined {
  return bundle.topics.find((t) => t.id === topicId);
}

export function getChapterById(bundle: SubjectContentBundle, chapterId: string): Chapter | undefined {
  return bundle.chapters.find((c) => c.id === chapterId);
}

export function getQuestionById(bundle: SubjectContentBundle, questionId: string): PYQQuestion | undefined {
  return bundle.questions.find((q) => q.id === questionId);
}

export function getTopicsForChapter(bundle: SubjectContentBundle, chapterId: string): Topic[] {
  return bundle.topics.filter((t) => t.chapterId === chapterId);
}

export function getQuestionsForTopic(bundle: SubjectContentBundle, topicId: string): PYQQuestion[] {
  return bundle.questions.filter((q) => q.topicIds.includes(topicId));
}

export function getQuestionsForChapter(bundle: SubjectContentBundle, chapterId: string): PYQQuestion[] {
  const chapterTopicIds = new Set(getTopicsForChapter(bundle, chapterId).map((t) => t.id));
  return bundle.questions.filter(
    (q) => q.chapterId === chapterId || q.topicIds.some((tid) => chapterTopicIds.has(tid))
  );
}

export function getRepeatedGroupsForTopic(
  bundle: SubjectContentBundle,
  topicId: string
): RepeatedQuestionGroup[] {
  return bundle.repeatedGroups.filter((g) => g.topicId === topicId);
}

export const ACCENT_STYLES: Record<
  SubjectAccentColor,
  {
    badgeBg: string;
    iconBox: string;
    borderHover: string;
    progressBar: string;
  }
> = {
  blue: {
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900',
    iconBox: 'from-blue-600 to-indigo-600',
    borderHover: 'hover:border-blue-400 dark:hover:border-blue-700',
    progressBar: 'from-blue-600 to-indigo-500',
  },
  indigo: {
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900',
    iconBox: 'from-indigo-600 to-violet-600',
    borderHover: 'hover:border-indigo-400 dark:hover:border-indigo-700',
    progressBar: 'from-indigo-600 to-violet-500',
  },
  emerald: {
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
    iconBox: 'from-emerald-600 to-teal-600',
    borderHover: 'hover:border-emerald-400 dark:hover:border-emerald-700',
    progressBar: 'from-emerald-600 to-teal-500',
  },
  amber: {
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
    iconBox: 'from-amber-500 to-orange-600',
    borderHover: 'hover:border-amber-400 dark:hover:border-amber-700',
    progressBar: 'from-amber-500 to-orange-500',
  },
  violet: {
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-900',
    iconBox: 'from-violet-600 to-purple-600',
    borderHover: 'hover:border-violet-400 dark:hover:border-violet-700',
    progressBar: 'from-violet-600 to-purple-500',
  },
  rose: {
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
    iconBox: 'from-rose-600 to-pink-600',
    borderHover: 'hover:border-rose-400 dark:hover:border-rose-700',
    progressBar: 'from-rose-600 to-pink-500',
  },
};
