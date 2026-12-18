import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(undefined);
const systemQuery = '(prefers-color-scheme: dark)';

function applyTheme(theme, preference) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themePreference = preference;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia?.(systemQuery);

    function syncTheme(preference) {
      const next = preference === 'system' ? (media?.matches ? 'dark' : 'light') : preference;
      applyTheme(next, preference);
      setTheme(next);
    }

    function onSystemChange() {
      if (root.dataset.themePreference === 'system') syncTheme('system');
    }

    function onStorage(event) {
      if (event.key !== root.dataset.themeStorageKey && event.key !== null) return;
      const value = event.newValue;
      syncTheme(value === 'light' || value === 'dark' ? value : 'system');
    }

    // Reconcile any system change between the early script and mounting.
    if (root.dataset.themePreference === 'system') syncTheme('system');
    media?.addEventListener?.('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media?.removeEventListener?.('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, next);
    setTheme(next);
    try {
      localStorage.setItem(root.dataset.themeStorageKey, next);
    } catch {
      // The current tab still keeps the selected theme when storage is blocked.
    }
  }, []);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider.');
  return context;
}
