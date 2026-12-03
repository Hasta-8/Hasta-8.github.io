import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const THEME_COLOR: Record<Theme, string> = { dark: '#140a0a', light: '#ffffff' }

function current(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

/** Dark by default; the choice is kept in localStorage (read before paint in index.html). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === 'undefined' ? 'dark' : current()))

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') root.dataset.theme = 'light'
    else delete root.dataset.theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Private mode or blocked storage: the toggle still works for this visit.
    }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { theme, toggle }
}
