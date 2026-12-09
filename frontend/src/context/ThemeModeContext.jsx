import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import createAppTheme from '../theme/theme';

const ThemeModeContext = createContext(null);

function getInitialPreference() {
  if (typeof window === 'undefined') return 'system';
  const saved = window.localStorage.getItem('ghar-kharcha-theme');
  return saved === 'light' || saved === 'dark' ? saved : 'system';
}

export function ThemeModeProvider({ children }) {
  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const [preference, setPreference] = useState(getInitialPreference);

  const mode = preference === 'system'
    ? (systemPrefersDark ? 'dark' : 'light')
    : preference;

  useEffect(() => {
    if (preference === 'system') {
      window.localStorage.removeItem('ghar-kharcha-theme');
    } else {
      window.localStorage.setItem('ghar-kharcha-theme', preference);
    }
  }, [preference]);

  const value = useMemo(() => ({
    mode,
    preference,
    toggleMode: () => setPreference(mode === 'dark' ? 'light' : 'dark'),
    useSystemTheme: () => setPreference('system'),
  }), [mode, preference]);

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within ThemeModeProvider');
  }
  return context;
}
