export interface UserPreferences {
  theme: 'light' | 'dark';
}

export interface SubjectProgress {
  studiedTopicIds: string[];
  recentTopicIds: string[];
}

export const PREFERENCES_KEY = 'gtu-study-hub:preferences';

export function getSubjectProgressKey(subjectId: string): string {
  return `gtu-study-hub:${subjectId}:progress`;
}

// Legacy single-subject keys from v1
const LEGACY_THEME_KEY = 'gtu-dc-theme';
const LEGACY_STUDIED_KEY = 'gtu-dc-studied';
const LEGACY_RECENT_KEY = 'gtu-dc-recent';

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadPreferences(): UserPreferences {
  try {
    const existing = safeParseJson<UserPreferences>(localStorage.getItem(PREFERENCES_KEY));
    if (existing && (existing.theme === 'light' || existing.theme === 'dark')) {
      return existing;
    }
    // Migrate legacy theme preference if present
    const legacyTheme = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacyTheme === 'dark' || legacyTheme === 'light') {
      const migrated: UserPreferences = { theme: legacyTheme };
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch {
    // Ignore storage access errors
  }
  return { theme: 'light' };
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage access errors
  }
}

export function loadSubjectProgress(subjectId: string): SubjectProgress {
  const key = getSubjectProgressKey(subjectId);
  try {
    const existing = safeParseJson<SubjectProgress>(localStorage.getItem(key));
    if (existing && Array.isArray(existing.studiedTopicIds) && Array.isArray(existing.recentTopicIds)) {
      return existing;
    }

    // Migrate legacy Data Compression progress transparently on first load
    if (subjectId === 'data-compression') {
      const legacyStudied = safeParseJson<string[]>(localStorage.getItem(LEGACY_STUDIED_KEY));
      const legacyRecent = safeParseJson<string[]>(localStorage.getItem(LEGACY_RECENT_KEY));
      if (legacyStudied || legacyRecent) {
        const migrated: SubjectProgress = {
          studiedTopicIds: Array.isArray(legacyStudied) ? legacyStudied : [],
          recentTopicIds: Array.isArray(legacyRecent) ? legacyRecent : [],
        };
        localStorage.setItem(key, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return { studiedTopicIds: [], recentTopicIds: [] };
}

export function saveSubjectProgress(subjectId: string, progress: SubjectProgress): void {
  const key = getSubjectProgressKey(subjectId);
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // Ignore storage access errors
  }
}
