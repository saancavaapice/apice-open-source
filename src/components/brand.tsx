import { Mountain, Monitor, Moon, Sun } from 'lucide-react'
import { brand, themes, useTheme } from '@/app/appearance'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand" aria-label={brand.name + ' ' + brand.descriptor}>
      <span className="brand-mark" aria-hidden="true">
        <Mountain size={24} strokeWidth={2.5} />
      </span>
      {!compact && <span className="brand-wordmark"><strong>{brand.name}</strong><small>{brand.descriptor}</small></span>}
    </span>
  )
}

const icons = { sistema: Monitor, claro: Sun, oscuro: Moon }

export function ThemePicker() {
  const { theme, setTheme } = useTheme()
  const Icon = icons[theme]
  return (
    <label className="theme-picker">
      <span className="sr-only">Tema de color</span>
      <Icon size={16} aria-hidden="true" />
      <select value={theme} onChange={event => {
        const selected = themes.find(option => option === event.target.value)
        if (selected) setTheme(selected)
      }}>
        <option value="sistema">Sistema</option>
        <option value="claro">Claro</option>
        <option value="oscuro">Oscuro</option>
      </select>
    </label>
  )
}
