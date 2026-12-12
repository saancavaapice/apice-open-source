import { createContext, useContext } from 'react'

export type Theme = 'sistema' | 'claro' | 'oscuro'
export const themes: readonly Theme[] = ['sistema', 'claro', 'oscuro']

export const brand = {
  name: 'Apice',
  tagline: 'Consulta una semana de entrenamiento ficticia.',
  descriptor: 'Entrenamiento abierto',
}

export const ThemeContext = createContext<{
  theme: Theme
  setTheme: (theme: Theme) => void
}>({ theme: 'sistema', setTheme: () => {} })

export const useTheme = () => useContext(ThemeContext)
