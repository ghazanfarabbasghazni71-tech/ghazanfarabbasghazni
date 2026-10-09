export type PortfolioTheme = 'dark' | 'light';
export const themeStorageKey = 'ghazni-portfolio-theme';
export function resolveTheme(value: string | null): PortfolioTheme {
  return value === 'light' ? 'light' : 'dark';
}
export const themeBootstrap = `(() => { let theme = 'dark'; try { if (localStorage.getItem('${themeStorageKey}') === 'light') theme = 'light'; } catch {} document.documentElement.dataset['theme'] = theme; document.documentElement.classList.toggle('dark', theme === 'dark'); })();`;