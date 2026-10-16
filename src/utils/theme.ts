export type Theme = 'dark' | 'light'

export function readTheme (): Theme  {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved == 'light' || saved == 'dark') return saved;
  } catch {
    // if can't read localStorage, use theme from HTML 
  }
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    //can't read, ให้ใช้โหมดสีใน state ต่อไปในรอบนี้
  }
}
