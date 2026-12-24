import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'spotmetal:theme';
const EVENT_NAME = 'spotmetal:theme-change';

export function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  if (document.documentElement.classList.contains('dark')) return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function setGlobalTheme(next: ThemeMode): void {
  if (typeof window === 'undefined') return;
  document.documentElement.classList.toggle('dark', next === 'dark');
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent<ThemeMode>(EVENT_NAME, { detail: next }));
}

export function useThemeMode(): [ThemeMode, (next: ThemeMode) => void] {
  const [theme, setThemeState] = useState<ThemeMode>('light');

  useEffect(() => {
    const initial = readInitialTheme();
    setThemeState(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
    document.documentElement.dataset.theme = initial;
    document.documentElement.style.colorScheme = initial;

    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail === 'light' || detail === 'dark') {
        setThemeState(detail);
      }
    };

    window.addEventListener(EVENT_NAME, onChange);
    return () => window.removeEventListener(EVENT_NAME, onChange);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    setGlobalTheme(next);
  }, []);

  return [theme, setTheme];
}
