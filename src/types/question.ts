export type ExamYear = number;
export type Marks = number;

export type QuestionTag =
  | 'diagram'
  | 'tree'
  | 'algorithm'
  | 'comparison'
  | 'calculation'
  | 'example'
  | 'theory';

export interface AnswerSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  latexLines?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  codeBlock?: string;
}

export interface PYQQuestion {
  id: string;
  year: ExamYear;
  questionNumber: string;
  subQuestion: string;
  isOr: boolean;
  marks: Marks;
  questionText: string;
  displayNote?: string;
  chapterId: string;
  topicIds: string[];
  isMultiTopic?: boolean;
  needsManualReview?: boolean;
  reviewNote?: string;
  tags: QuestionTag[];
  modelAnswer: {
    summaryBadge: string;
    sections: AnswerSection[];
    inlineVisualId?: string;
  };
}

export interface RepeatedQuestionGroup {
  id: string;
  matchType: 'exact' | 'conceptual';
  conceptTitle: string;
  description: string;
  topicId: string;
  questionIds: string[];
}
