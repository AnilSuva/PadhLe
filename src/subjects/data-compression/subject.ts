import type { SubjectContentBundle } from '../../types';
import { CHAPTERS } from './chapters';
import { TOPICS_PART_1 } from './topics/part1';
import { TOPICS_PART_2 } from './topics/part2';
import { QUESTIONS_2023 } from './questions/2023';
import { QUESTIONS_2024 } from './questions/2024';
import { QUESTIONS_2025 } from './questions/2025';
import { REPEATED_QUESTION_GROUPS } from './repeated-questions';
import { VisualRenderer } from './visualizations/VisualRenderer';

export const DATA_COMPRESSION_BUNDLE: SubjectContentBundle = {
  chapters: CHAPTERS,
  topics: [...TOPICS_PART_1, ...TOPICS_PART_2],
  questions: [...QUESTIONS_2023, ...QUESTIONS_2024, ...QUESTIONS_2025],
  repeatedGroups: REPEATED_QUESTION_GROUPS,
  VisualRenderer,
};
