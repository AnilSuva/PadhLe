import type { ComponentType } from 'react';
import type { Chapter } from './chapter';
import type { Topic } from './topic';
import type { PYQQuestion, RepeatedQuestionGroup } from './question';

export type SubjectAvailabilityStatus = 'available' | 'coming-soon';

export type SubjectAccentColor =
  | 'blue'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'violet'
  | 'rose';

export type SubjectIconName =
  | 'archive'
  | 'database'
  | 'cpu'
  | 'network'
  | 'layers'
  | 'book';

export interface SubjectKeyDiagram {
  topicId: string;
  title: string;
  visualId: string;
}

export interface SubjectConfig {
  id: string;
  shortCode: string;
  name: string;
  code: string;
  shortDescription: string;
  semester: number;
  courseType: string;
  icon: SubjectIconName;
  accentColor: SubjectAccentColor;
  stats: {
    chapters: number;
    topics: number;
    questions: number;
  };
  examYears: number[];
  status: SubjectAvailabilityStatus;
  syllabusNote?: string;
  searchPlaceholder?: string;
  questionSearchPlaceholder?: string;
  highYieldTopicIds?: string[];
  keyDiagrams?: SubjectKeyDiagram[];
  loadContent?: () => Promise<SubjectContentBundle>;
}

export interface SubjectContentBundle {
  chapters: Chapter[];
  topics: Topic[];
  questions: PYQQuestion[];
  repeatedGroups: RepeatedQuestionGroup[];
  VisualRenderer?: ComponentType<{ visualId: string }>;
}
