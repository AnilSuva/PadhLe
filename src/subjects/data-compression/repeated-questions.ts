import type { RepeatedQuestionGroup } from '../../types';

export const REPEATED_QUESTION_GROUPS: RepeatedQuestionGroup[] = [
  // =========================================================
  // EXACT / NEAR-EXACT REPEATED QUESTIONS
  // =========================================================
  {
    id: 'rep-huffman-apps',
    matchType: 'exact',
    conceptTitle: 'Applications of Huffman Coding',
    description:
      'Asked identically in 2023 & 2024 as 3-mark listing questions, and expanded to 7 marks in 2025 specifically covering Audio, Text, and Lossless Image compression.',
    topicId: 't2-6',
    questionIds: ['2023-q2a', '2024-q2a', '2025-q2c-or'],
  },
  {
    id: 'rep-dict-static-dynamic',
    matchType: 'exact',
    conceptTitle: 'Dictionary Definition & Static vs. Dynamic Dictionary',
    description:
      'Asked across all three consecutive years (2023, 2024, 2025) for 4 marks with nearly identical wording.',
    topicId: 't3-1',
    questionIds: ['2023-q3b-or', '2024-q3b-or', '2025-q4b'],
  },
  {
    id: 'rep-bwt',
    matchType: 'exact',
    conceptTitle: 'Burrows–Wheeler Transform (BWT) with Example',
    description:
      'Repeated every year (2023 & 2024 for 7 marks with example; 2025 for 4 marks).',
    topicId: 't4-2',
    questionIds: ['2023-q4c', '2024-q4c', '2025-q3b-or'],
  },
  {
    id: 'rep-calic',
    matchType: 'exact',
    conceptTitle: 'CALIC (Context-Based Adaptive Lossless Image Coding)',
    description:
      'Appeared in every paper (2023 for 7 marks with example, 2024 as 4-mark short note, 2025 for 7 marks in detail).',
    topicId: 't5-2',
    questionIds: ['2023-q4c-or', '2024-q5b', '2025-q5c-or'],
  },
  {
    id: 'rep-ppm',
    matchType: 'exact',
    conceptTitle: 'Prediction with Partial Match (PPM)',
    description:
      'Appeared in all three years (2023 for 3 marks focusing on escape symbol, 2024 for 7 marks with example, 2025 for 4 marks).',
    topicId: 't4-1',
    questionIds: ['2023-q4a-or', '2024-q5c-or', '2025-q3b'],
  },
  {
    id: 'rep-vq-advantages',
    matchType: 'exact',
    conceptTitle: 'Advantages of Vector Quantization over Scalar Quantization',
    description:
      'Repeated in all three papers (2023 & 2024 for 4 marks; 2025 for 3 marks).',
    topicId: 't6-5',
    questionIds: ['2023-q5b-or', '2024-q5b-or', '2025-q4a-or'],
  },
  {
    id: 'rep-digram',
    matchType: 'exact',
    conceptTitle: 'Diagram (Digram) Coding with Example',
    description:
      'Asked with nearly identical wording in 2023 (4 marks) and 2024 (3 marks).',
    topicId: 't3-1',
    questionIds: ['2023-q3b', '2024-q5a-or'],
  },
  {
    id: 'rep-lossy-lossless',
    matchType: 'exact',
    conceptTitle: 'Distinguish / Compare Lossy and Lossless Compression',
    description:
      'Core Unit 1 comparison asked identically in 2023 (3 marks) and 2024 (4 marks).',
    topicId: 't1-1',
    questionIds: ['2023-q1a', '2024-q3b'],
  },
  {
    id: 'rep-mtf',
    matchType: 'exact',
    conceptTitle: 'Move-to-Front (MTF) Coding',
    description:
      'Asked in 2023 (4 marks) and 2025 (4 marks, explicitly requesting an example).',
    topicId: 't4-3',
    questionIds: ['2023-q4b-or', '2025-q4b-or'],
  },
  {
    id: 'rep-lbg',
    matchType: 'exact',
    conceptTitle: 'Linde–Buzo–Gray (LBG) Algorithm',
    description:
      'Asked in 2023 (7 marks in detail) and 2025 (4 marks in brief, printed as "(LBZ)").',
    topicId: 't6-6',
    questionIds: ['2023-q5c-or', '2025-q5b-or'],
  },
  {
    id: 'rep-old-jpeg',
    matchType: 'exact',
    conceptTitle: 'Old JPEG Standard',
    description:
      'Asked directly in 2023 (3-mark short note) and expanded to 7 marks in 2025 ("Explain old JPEG standard in detail").',
    topicId: 't5-1',
    questionIds: ['2023-q4a', '2025-q5c'],
  },
  {
    id: 'rep-huffman-vs-arith',
    matchType: 'exact',
    conceptTitle: 'Compare Huffman Coding and Arithmetic Coding',
    description:
      'Asked in 2023 (4 marks) and expanded in 2024 (7 marks including definition & significance).',
    topicId: 't2-8',
    questionIds: ['2023-q2b', '2024-q3c'],
  },

  // =========================================================
  // CONCEPTUALLY SIMILAR QUESTIONS (DIFFERENT WORDING / NUMERICALS)
  // =========================================================
  {
    id: 'sim-udc-prefix',
    matchType: 'conceptual',
    conceptTitle: 'UDC & Prefix Code Verification (Sardinas–Patterson)',
    description:
      'Both questions test determining whether given binary codeword sets are Uniquely Decodable and/or Prefix codes using different codeword sets.',
    topicId: 't1-5',
    questionIds: ['2024-q2c', '2025-q2b'],
  },
  {
    id: 'sim-huffman-build',
    matchType: 'conceptual',
    conceptTitle: 'Huffman Coding Construction, Entropy & Minimum Variance',
    description:
      '2023 tests theory + example + Minimum Variance definition; 2025 tests numerical Entropy, Huffman tree construction, and Expected Code Length.',
    topicId: 't2-1',
    questionIds: ['2023-q1c', '2025-q1c'],
  },
  {
    id: 'sim-adaptive-huffman',
    matchType: 'conceptual',
    conceptTitle: 'Adaptive Huffman Encoding Procedure & Dynamic Tree Trace',
    description:
      '2024 requires tracing FGK on `"a a r d v a r k"`; 2025 asks for the FGK encoding procedure with a student-chosen dynamic example.',
    topicId: 't2-2',
    questionIds: ['2024-q2c-or', '2025-q2c'],
  },
  {
    id: 'sim-golomb',
    matchType: 'conceptual',
    conceptTitle: 'Golomb Code Theory & Numerical Design',
    description:
      'Tested across all 3 years: numerical table for m=9 (2023), short note (2024), and numerical table for m=7 (2025).',
    topicId: 't2-3',
    questionIds: ['2023-q2c-or', '2024-q2b', '2025-q2a'],
  },
  {
    id: 'sim-rice',
    matchType: 'conceptual',
    conceptTitle: 'Rice Coding Technique',
    description:
      'Asked as a short note (2024) and as an explanation with example (2025).',
    topicId: 't2-4',
    questionIds: ['2024-q4b-or', '2025-q3a'],
  },
  {
    id: 'sim-tunstall',
    matchType: 'conceptual',
    conceptTitle: 'Tunstall Coding Technique with Example',
    description:
      'Tested identically as conceptual variable-to-fixed coding with example in 2024 (4M) and 2025 (3M).',
    topicId: 't2-5',
    questionIds: ['2024-q4b', '2025-q3a-or'],
  },
  {
    id: 'sim-arithmetic-tag',
    matchType: 'conceptual',
    conceptTitle: 'Arithmetic Coding Tag Generation & Decoding',
    description:
      'Four questions testing exact Arithmetic interval subdivision and tag decoding procedures across different alphabets/strings (`BACBA`, `0.128192`, `ABCABD`).',
    topicId: 't2-7',
    questionIds: ['2023-q2c', '2024-q3a-or', '2025-q3c', '2025-q3c-or'],
  },
  {
    id: 'sim-lz77',
    matchType: 'conceptual',
    conceptTitle: 'LZ77 / Sliding Window Compression Algorithm & Window Impact',
    description:
      'All three years test the LZ77 sliding window mechanism: window-size justification & pros/cons (2023), sliding window explanation + example (2024), and LZ77 encode/decode procedure + example (2025).',
    topicId: 't3-2',
    questionIds: ['2023-q3c', '2024-q3c-or', '2025-q4c-or'],
  },
  {
    id: 'sim-lz78-lzw',
    matchType: 'conceptual',
    conceptTitle: 'LZ78 & LZW Explicit Dictionary Encoding and Decoding',
    description:
      'Tests LZ78 encode/decode + LZW encoding of `wabba␢...` (2023), LZ78 encoding of `SATATASACITASA` (2024), LZW decoding (2024), and LZ78 encode/decode procedure + example (2025).',
    topicId: 't3-3',
    questionIds: ['2023-q3c-or', '2024-q4a', '2024-q4c-or', '2025-q4c'],
  },
  {
    id: 'sim-need-metrics',
    matchType: 'conceptual',
    conceptTitle: 'Need for Data Compression & Performance Measurements',
    description:
      'Covers why compression is essential in communication/storage and how metrics (Compression Ratio, bit rate, saving %) evaluate algorithms.',
    topicId: 't1-1',
    questionIds: ['2024-q1a', '2024-q3a', '2025-q1a'],
  },
  {
    id: 'sim-models',
    matchType: 'conceptual',
    conceptTitle: 'Data Modeling & Markov Models',
    description:
      '2023 focuses specifically on Markov Models (4M); 2024 asks broadly for Data Modeling and all model types including Physical, Probability, and Markov (7M).',
    topicId: 't1-4',
    questionIds: ['2023-q1b', '2024-q1c'],
  },
  {
    id: 'sim-adaptive-quant',
    matchType: 'conceptual',
    conceptTitle: 'Adaptive Quantization (Forward & Backward Adaptive)',
    description:
      '2023 asks directly for Forward Adaptive and Backward Adaptive (4M); 2025 asks Adaptive Quantization in brief (3M).',
    topicId: 't6-3',
    questionIds: ['2023-q5b', '2025-q5a'],
  },
  {
    id: 'sim-nonuniform-quant',
    matchType: 'conceptual',
    conceptTitle: 'Non-Uniform vs. Uniform Quantization',
    description:
      '2023 asks to differentiate Uniform and Non-Uniform quantization (3M); 2025 asks to explain Non-Uniform quantization in brief (3M).',
    topicId: 't6-2',
    questionIds: ['2023-q5a-or', '2025-q5a-or'],
  },
  {
    id: 'sim-quant-need-sampling',
    matchType: 'conceptual',
    conceptTitle: 'Need for Quantization & Sampling',
    description:
      '2023 covers need and types of quantization (3M); 2025 covers sampling and quantization in brief (3M).',
    topicId: 't6-2',
    questionIds: ['2023-q5a', '2025-q4a'],
  },
];
