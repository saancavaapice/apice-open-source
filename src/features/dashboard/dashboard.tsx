import { Activity, ArrowRight, CalendarDays, Clock3, Route } from 'lucide-react'
import { Link } from 'react-router'
import { brand } from '@/app/appearance'
import { previewPath } from '@/app/sections'
import { Button } from '@/components/ui/button'
import { demoSessions, formatSession, summarize, type Session } from './demo'

export const completedSessions = demoSessions.filter(session => session.completed)
const upcomingSessions = demoSessions.filter(session => !session.completed)

export function SessionList({ sessions }: { sessions: readonly Session[] }) {
  return (
    <ul className="session-list">
      {sessions.map(session => (
        <li key={session.id}>
          <strong>{session.name}</strong>
          <span>{session.day} · {formatSession(session)}</span>
          <span>{session.completed ? 'Completada' : 'Planificada'}</span>
        </li>
      ))}
    </ul>
  )
}

export function ActivityMetrics() {
  const { count, minutes, kilometers } = summarize(completedSessions)
  const metrics = [
    { name: 'Actividades completadas', value: count, icon: Activity },
    { name: 'Tiempo de entrenamiento', value: `${minutes} min`, icon: Clock3 },
    { name: 'Distancia total', value: `${kilometers} km`, icon: Route },
  ]
  return (
    <div className="metric-grid">
      {metrics.map(({ name, value, icon: Icon }) => (
        <article className="panel metric" key={name}>
          <div className="feature-icon"><Icon size={19} aria-hidden="true" /></div>
          <h3>{name}</h3>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  )
}

export function Dashboard() {
  return (
    <>
      <section className="dashboard-hero" aria-labelledby="dashboard-title">
        <div>
          <h1 id="dashboard-title">Tu centro de entrenamiento</h1>
          <p>{brand.tagline}</p>
        </div>
        <Button asChild><Link to={previewPath('calendario')}>Abrir calendario <ArrowRight size={16} aria-hidden="true" /></Link></Button>
      </section>
      <section aria-labelledby="resumen">
        <div className="section-heading"><h2 id="resumen">Resumen de actividad</h2><span>Semana de ejemplo</span></div>
        <ActivityMetrics />
      </section>
      <section className="panel summary">
        <div className="feature-icon"><CalendarDays size={20} aria-hidden="true" /></div>
        <h2>Próximas sesiones</h2>
        <SessionList sessions={upcomingSessions} />
      </section>
    </>
  )
}
