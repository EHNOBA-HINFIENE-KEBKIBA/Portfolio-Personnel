import {
  useLayoutEffect,
  useState,
} from 'react';
import { PreferencesContext } from './preferences';
import { translations } from './translations';

function readPreference(key, allowedValues, fallback) {
  if (typeof window === 'undefined') return fallback;

  try {
    const storedValue = window.localStorage.getItem(key);
    return allowedValues.includes(storedValue) ? storedValue : fallback;
  } catch (error) {
    console.warn(`Could not read the ${key} preference.`, error);
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Could not save the ${key} preference.`, error);
  }
}

export function PreferencesProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    readPreference('portfolio-language', ['fr', 'en'], 'fr'),
  );
  const [theme, setTheme] = useState(() =>
    readPreference('portfolio-theme', ['dark', 'light'], 'dark'),
  );

  useLayoutEffect(() => {
    const copy = translations[language];
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.title = copy.documentTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', copy.metaDescription);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#07111f' : '#f5f8fc');

    savePreference('portfolio-language', language);
    savePreference('portfolio-theme', theme);
  }, [language, theme]);

  const value = {
    language,
    setLanguage,
    theme,
    setTheme,
    copy: translations[language],
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
