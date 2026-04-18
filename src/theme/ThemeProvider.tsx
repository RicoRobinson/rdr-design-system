import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ThemeMode } from '../tokens/types';

const STORAGE_KEY = 'rdr-theme';

export interface ThemeContextValue {
  /** Currently active theme */
  theme: ThemeMode;
  /** Change the active theme */
  setTheme: (mode: ThemeMode) => void;
  /** Whether system preference is dark */
  systemPrefersDark: boolean;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  /**
   * Initial theme. Used for SSR — must match what the server rendered.
   * @default 'light'
   */
  defaultTheme?: ThemeMode;
  /**
   * When true, applies `data-theme` to `document.documentElement` instead
   * of a wrapper div. Useful when you need theme CSS vars on the <html> element.
   * @default false
   */
  global?: boolean;
  /**
   * Persist the user's theme choice in localStorage.
   * @default true
   */
  storageKey?: string | false;
}

function getStoredTheme(storageKey: string): ThemeMode | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'light' || stored === 'dark' || stored === 'high-contrast') return stored;
  } catch {
    // localStorage not available
  }
  return null;
}

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  global = false,
  storageKey = STORAGE_KEY,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (storageKey) {
      const stored = getStoredTheme(storageKey);
      if (stored) return stored;
    }
    return defaultTheme;
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track system preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPrefersDark(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Apply data-theme attribute
  useEffect(() => {
    const target = global ? document.documentElement : containerRef.current;
    if (!target) return;
    target.setAttribute('data-theme', theme);
  }, [theme, global]);

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setThemeState(mode);
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, mode);
        } catch {
          // localStorage not available
        }
      }
    },
    [storageKey],
  );

  const value = useMemo(
    () => ({ theme, setTheme, systemPrefersDark }),
    [theme, setTheme, systemPrefersDark],
  );

  if (global) {
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
  }

  return (
    <ThemeContext.Provider value={value}>
      <div ref={containerRef} data-theme={theme} style={{ display: 'contents' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

/** Access the current theme and theme controls */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}
