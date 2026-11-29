import type { SubjectConfig } from '../types';
import { DATA_COMPRESSION_META } from './data-compression/meta';

/**
 * Single source of truth for all GTU Engineering subjects in the study platform.
 * Adding a new subject requires only adding its folder and registering its metadata here.
 */
export const SUBJECT_REGISTRY: SubjectConfig[] = [
  DATA_COMPRESSION_META,
];

export function getSubjectById(subjectId: string | undefined): SubjectConfig | undefined {
  if (!subjectId) return undefined;
  return SUBJECT_REGISTRY.find((s) => s.id === subjectId);
}
