export interface DefinitionItem {
  term: string;
  definition: string;
  keywords: string[];
}

export interface TheorySection {
  heading: string;
  bullets?: string[];
  paragraphs?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface FormulaItem {
  name: string;
  latex: string;
  variables: { symbol: string; meaning: string }[];
  meaning: string;
  example?: {
    problem: string;
    steps: string[];
    result: string;
  };
}

export interface AlgorithmBlock {
  name: string;
  input: string;
  output: string;
  steps: { text: string; examImportant?: boolean }[];
  pseudocode?: string;
  workedExample: {
    title: string;
    steps: string[];
    result: string;
  };
}

export interface Topic {
  id: string;
  chapterId: string;
  code: string;
  title: string;
  syllabusRef: string;
  needsManualReview?: boolean;
  reviewNote?: string;
  visualId: string;
  visualTitle: string;
  introduction: {
    whatItIs: string;
    purpose: string;
    whyInCompression: string;
    beginnerAnalogy: string;
  };
  definitions: DefinitionItem[];
  theory: TheorySection[];
  formulas: FormulaItem[];
  algorithm?: AlgorithmBlock;
  quickRevisionNotes: string[];
}
