import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { loadPreferences, savePreferences } from '../lib/storage';

interface PreferencesContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(() => loadPreferences().theme === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    savePreferences({ theme: darkMode ? 'dark' : 'light' });
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  return (
    <PreferencesContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
