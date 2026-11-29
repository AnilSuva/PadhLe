import type { SubjectConfig } from '../types';
import { DATA_COMPRESSION_META } from './data-compression/meta';

/**
 * Single source of truth for all GTU Engineering subjects in the study platform.
 * Adding a new subject requires only adding its folder and registering its metadata here.
 */
export const SUBJECT_REGISTRY: SubjectConfig[] = [
  DATA_COMPRESSION_META,
  {
    id: 'database-management-systems',
    shortCode: 'DBMS',
    name: 'Database Management Systems',
    code: '3130703',
    shortDescription:
      'Relational algebra, ER modeling, SQL, normalization (1NF–BCNF), indexing, B+-trees, query optimization, and transaction concurrency control.',
    semester: 3,
    courseType: 'Core',
    icon: 'database',
    accentColor: 'emerald',
    stats: { chapters: 0, topics: 0, questions: 0 },
    examYears: [],
    status: 'coming-soon',
  },
  {
    id: 'operating-systems',
    shortCode: 'OS',
    name: 'Operating Systems',
    code: '3140702',
    shortDescription:
      'Process scheduling, IPC, synchronization & deadlocks, virtual memory paging, file systems, disk scheduling, and Linux kernel concepts.',
    semester: 4,
    courseType: 'Core',
    icon: 'cpu',
    accentColor: 'indigo',
    stats: { chapters: 0, topics: 0, questions: 0 },
    examYears: [],
    status: 'coming-soon',
  },
  {
    id: 'computer-networks',
    shortCode: 'CN',
    name: 'Computer Networks',
    code: '3150710',
    shortDescription:
      'OSI & TCP/IP models, framing & error control, MAC protocols, IP addressing & routing (OSPF/BGP), TCP congestion control, and application protocols.',
    semester: 5,
    courseType: 'Core',
    icon: 'network',
    accentColor: 'violet',
    stats: { chapters: 0, topics: 0, questions: 0 },
    examYears: [],
    status: 'coming-soon',
  },
  {
    id: 'software-engineering',
    shortCode: 'SE',
    name: 'Software Engineering',
    code: '3150711',
    shortDescription:
      'SDLC & agile models, SRS & requirements engineering, architectural design, UML modeling, software testing, risk management, and SQA.',
    semester: 5,
    courseType: 'Core',
    icon: 'layers',
    accentColor: 'amber',
    stats: { chapters: 0, topics: 0, questions: 0 },
    examYears: [],
    status: 'coming-soon',
  },
];

export function getSubjectById(subjectId: string | undefined): SubjectConfig | undefined {
  if (!subjectId) return undefined;
  return SUBJECT_REGISTRY.find((s) => s.id === subjectId);
}
