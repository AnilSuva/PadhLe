import type { SubjectConfig } from '../../types';

export const DATA_COMPRESSION_META: SubjectConfig = {
  id: 'data-compression',
  shortCode: 'DC',
  name: 'Data Compression',
  code: '3171615',
  shortDescription:
    'Lossless & lossy source coding, Huffman & Arithmetic coding, dictionary methods (LZ77/LZ78/LZW), context models (PPM/BWT/MTF), lossless image compression (CALIC/JPEG-LS), and scalar/vector quantization.',
  semester: 7,
  courseType: 'Elective',
  icon: 'archive',
  accentColor: 'blue',
  stats: {
    chapters: 6,
    topics: 30,
    questions: 75,
  },
  examYears: [2023, 2024, 2025],
  status: 'available',
  syllabusNote:
    'Topics that appeared in PYQs without an exact standalone bullet in the official GTU syllabus PDF or spanning multiple units are transparently flagged inside their topic pages.',
  searchPlaceholder: 'Search any exam-relevant topic (e.g., Huffman, Arithmetic, LZ77, CALIC, LBG)...',
  questionSearchPlaceholder:
    'Search question text (e.g., Golomb, CALIC, LZW, BACBA, Markov, BWT, LBG)...',
  highYieldTopicIds: ['t2-7', 't3-3', 't5-2', 't4-2', 't6-5', 't2-3'],
  keyDiagrams: [
    { topicId: 't2-1', title: 'Huffman & Minimum Variance Tree (2025 Q.1(c))', visualId: 'vis-huffman-tree' },
    { topicId: 't2-2', title: 'Adaptive Huffman FGK Tree ("aardvark", 2024 Q.2 OR)', visualId: 'vis-adaptive-huffman' },
    { topicId: 't2-7', title: 'Arithmetic Coding Interval Zoom & Decoder (2023/2025)', visualId: 'vis-arithmetic-coding' },
    { topicId: 't3-2', title: 'LZ77 Sliding Window Highlighter', visualId: 'vis-lz77' },
    { topicId: 't3-3', title: 'LZ78 & LZW Step-by-Step Dictionary (2023/2024)', visualId: 'vis-lz78-lzw' },
    { topicId: 't4-2', title: 'Burrows–Wheeler Transform Matrix (2023/2024/2025)', visualId: 'vis-bwt' },
    { topicId: 't5-2', title: 'CALIC 7-Neighbor GAP Stencil (2023/2024/2025)', visualId: 'vis-calic' },
    { topicId: 't6-6', title: 'LBG Codebook Clustering & Splitting (2023/2025)', visualId: 'vis-lbg' },
  ],
  loadContent: () => import('./subject').then((m) => m.DATA_COMPRESSION_BUNDLE),
};
