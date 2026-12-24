import { useCallback, useEffect, useState } from 'react';

export type ViewMode = 'human' | 'agent';

const STORAGE_KEY = 'spotmetal:view-mode';
const EVENT_NAME = 'spotmetal:view-mode-change';

export function readInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') return 'human';
  const params = new URLSearchParams(window.location.search);
  const q = (params.get('view') || params.get('mode') || '').toLowerCase();
  if (q === 'agent' || q === 'human') return q;
  const domAttr = document.documentElement.dataset.viewMode;
  if (domAttr === 'agent' || domAttr === 'human') return domAttr;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'agent' || saved === 'human') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'human';
}

export function setGlobalViewMode(next: ViewMode): void {
  if (typeof window === 'undefined') return;
  document.documentElement.dataset.viewMode = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  try {
    const url = new URL(window.location.href);
    if (next === 'agent') {
      url.searchParams.set('view', 'agent');
    } else {
      url.searchParams.delete('view');
      url.searchParams.delete('mode');
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent<ViewMode>(EVENT_NAME, { detail: next }));
}

export function useViewMode(): [ViewMode, (next: ViewMode) => void] {
  const [mode, setModeState] = useState<ViewMode>('human');

  useEffect(() => {
    const initial = readInitialViewMode();
    setModeState(initial);
    document.documentElement.dataset.viewMode = initial;

    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<ViewMode>).detail;
      if (detail === 'human' || detail === 'agent') {
        setModeState(detail);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        const cur = document.documentElement.dataset.viewMode === 'agent' ? 'agent' : 'human';
        setGlobalViewMode(cur === 'agent' ? 'human' : 'agent');
      }
    };

    window.addEventListener(EVENT_NAME, onChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(EVENT_NAME, onChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const setMode = useCallback((next: ViewMode) => {
    setModeState(next);
    setGlobalViewMode(next);
  }, []);

  return [mode, setMode];
}
