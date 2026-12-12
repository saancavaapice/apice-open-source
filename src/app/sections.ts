import { Activity, BarChart3, CalendarDays, House, Settings } from 'lucide-react'

export const sections = [
  { slug: '', name: 'Inicio', icon: House },
  { slug: 'calendario', name: 'Calendario', icon: CalendarDays },
  { slug: 'actividades', name: 'Actividades', icon: Activity },
  { slug: 'rendimiento', name: 'Rendimiento', icon: BarChart3 },
  { slug: 'configuracion', name: 'Configuración', icon: Settings },
]

export const previewPath = (slug = '') => slug ? '/vista-previa/' + slug : '/vista-previa'
