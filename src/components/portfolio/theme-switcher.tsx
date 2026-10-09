import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { resolveTheme, themeStorageKey, type PortfolioTheme } from '@/lib/theme';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<PortfolioTheme>('dark');
  useEffect(() => {
    setTheme(resolveTheme(document.documentElement.dataset['theme'] ?? null));
    const synchronize = (event: StorageEvent) => {
      if (event.key !== themeStorageKey && event.key !== null) return;
      const next = resolveTheme(event.newValue);
      document.documentElement.dataset['theme'] = next;
      document.documentElement.classList.toggle('dark', next === 'dark');
      setTheme(next);
    };
    window.addEventListener('storage', synchronize);
    return () => window.removeEventListener('storage', synchronize);
  }, []);
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  return <Button variant="ghost" size="icon" className="theme-switcher" aria-label={label} title={label} onClick={() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset['theme'] = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
    setTheme(next);
    try { localStorage.setItem(themeStorageKey, next); } catch { /* Theme remains usable when storage is disabled. */ }
  }}>{theme === 'dark' ? <Sun aria-hidden="true"/> : <Moon aria-hidden="true"/>}</Button>;
}