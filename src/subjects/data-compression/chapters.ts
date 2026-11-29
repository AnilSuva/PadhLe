import type { Chapter } from '../../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch-1',
    number: 1,
    title: 'Introduction',
    syllabusTitle: 'Introduction',
    hours: 3,
    overview:
      'Foundations of data compression, lossless vs. lossy paradigms, compression performance metrics, two-stage modeling and coding architecture, information theory (entropy), data models (physical, probability, Markov), and uniquely decodable / prefix codes.',
  },
  {
    id: 'ch-2',
    number: 2,
    title: 'Huffman Coding',
    syllabusTitle: 'Huffman coding',
    hours: 12,
    overview:
      'Optimal variable-length prefix codes (Huffman & Minimum Variance Huffman), Dynamic/Adaptive Huffman coding (FGK), specialized integer/fixed-output codes (Golomb, Rice, Tunstall), practical applications, and Arithmetic Coding tag generation & decoding.',
  },
  {
    id: 'ch-3',
    number: 3,
    title: 'Dictionary Techniques',
    syllabusTitle: 'Dictionaty Techniques',
    hours: 7,
    overview:
      'Phrase-based compression replacing repeated substrings with dictionary indices: Static dictionaries (Digram coding), Adaptive sliding-window compression (LZ77), explicit dictionary parsing (LZ78 & LZW), and real-world text/image applications.',
  },
  {
    id: 'ch-4',
    number: 4,
    title: 'Context Based Compression',
    syllabusTitle: 'Context based Compression',
    hours: 5,
    overview:
      'Exploiting variable-order symbol context to sharpen probability estimates: Prediction with Partial Match (PPM) with escape symbols and exclusion, the reversible Burrows-Wheeler block sorting transform (BWT), and Move-to-Front (MTF) coding.',
  },
  {
    id: 'ch-5',
    number: 5,
    title: 'Lossless Image Compression',
    syllabusTitle: 'Lossless Image Compression',
    hours: 7,
    overview:
      'Spatial prediction and context-adaptive residual coding for exact image reconstruction: The Old JPEG lossless standard (7 predictors), CALIC (GAP & context modeling), JPEG-LS (LOCO-I median edge detector), and foundational Run-Length Encoding (RLE).',
  },
  {
    id: 'ch-6',
    number: 6,
    title: 'Mathematical Preliminaries for Lossy Coding',
    syllabusTitle: 'Mathematical Preliminaries for Lossy Coding',
    hours: 8,
    overview:
      'Controlled distortion vs. bit-rate tradeoffs: Distortion metrics (SNR), sampling and scalar quantization (uniform, non-uniform, companded, forward/backward adaptive, entropy-coded Lloyd-Max), and Vector Quantization with the Linde-Buzo-Gray (LBG) algorithm.',
  },
];
