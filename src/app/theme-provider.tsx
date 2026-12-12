import { useLayoutEffect, useState, type ReactNode } from 'react'
import { ThemeContext, themes, type Theme } from './appearance'

const key = 'apice-open-source-tema'

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(key)
    return themes.find(theme => theme === stored) ?? 'sistema'
  } catch {
    return 'sistema'
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(readTheme)

  useLayoutEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    function apply() {
      document.documentElement.dataset.theme =
        theme === 'oscuro' || (theme === 'sistema' && media.matches) ? 'oscuro' : 'claro'
    }
    apply()
    if (theme === 'sistema') media.addEventListener('change', apply)
    try {
      localStorage.setItem(key, theme)
    } catch {
      // La preferencia sigue activa durante esta visita.
    }
    return () => media.removeEventListener('change', apply)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}
