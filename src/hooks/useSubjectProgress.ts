import { useCallback, useEffect, useState } from 'react';
import { loadSubjectProgress, saveSubjectProgress, SubjectProgress } from '../lib/storage';

export function useSubjectProgress(subjectId: string) {
  const [progress, setProgress] = useState<SubjectProgress>(() => loadSubjectProgress(subjectId));

  // Reload whenever active subject changes
  useEffect(() => {
    setProgress(loadSubjectProgress(subjectId));
  }, [subjectId]);

  const toggleStudied = useCallback(
    (topicId: string) => {
      setProgress((prev) => {
        const exists = prev.studiedTopicIds.includes(topicId);
        const next: SubjectProgress = {
          ...prev,
          studiedTopicIds: exists
            ? prev.studiedTopicIds.filter((id) => id !== topicId)
            : [...prev.studiedTopicIds, topicId],
        };
        saveSubjectProgress(subjectId, next);
        return next;
      });
    },
    [subjectId]
  );

  const markRecent = useCallback(
    (topicId: string) => {
      setProgress((prev) => {
        const next: SubjectProgress = {
          ...prev,
          recentTopicIds: [topicId, ...prev.recentTopicIds.filter((id) => id !== topicId)].slice(0, 8),
        };
        saveSubjectProgress(subjectId, next);
        return next;
      });
    },
    [subjectId]
  );

  return {
    studiedTopicIds: progress.studiedTopicIds,
    recentTopicIds: progress.recentTopicIds,
    toggleStudied,
    markRecent,
  };
}
