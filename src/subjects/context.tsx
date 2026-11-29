import React, { createContext, useContext } from 'react';
import type { SubjectConfig, SubjectContentBundle } from '../types';

export interface SubjectContextValue {
  subject: SubjectConfig;
  bundle: SubjectContentBundle;
  studiedTopicIds: string[];
  recentTopicIds: string[];
  toggleStudied: (topicId: string) => void;
  markRecent: (topicId: string) => void;
}

const SubjectContext = createContext<SubjectContextValue | null>(null);

export const SubjectProvider: React.FC<{
  value: SubjectContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <SubjectContext.Provider value={value}>{children}</SubjectContext.Provider>
);

export function useSubject(): SubjectContextValue {
  const ctx = useContext(SubjectContext);
  if (!ctx) {
    throw new Error('useSubject must be used inside a SubjectProvider');
  }
  return ctx;
}
