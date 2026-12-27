export type Theme = 'light' | 'dark';
export function readSavedTheme(): Theme | null {
    try {
        const saved = localStorage.getItem('portfolio-theme') ?? localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark')
            return saved;
    }
    catch { }
    return null;
}
export function systemTheme(): Theme {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
export function readTheme(): Theme {
    const saved = readSavedTheme();
    if (saved)
        return saved;
    const current = document.documentElement.dataset.theme;
    return current === 'light' || current === 'dark' ? current : systemTheme();
}
export function saveTheme(theme: Theme) {
    try {
        localStorage.setItem('portfolio-theme', theme);
    }
    catch { }
}