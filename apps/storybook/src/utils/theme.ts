export const THEMES = {light: 'light', dark: 'dark'}

// Follow the OS color scheme until a theme is picked in the toolbar
export const DEFAULT_THEME =
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
