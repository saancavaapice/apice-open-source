import { Link, Route, Routes } from 'react-router'
import { Brand, ThemePicker } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Dashboard, ActivityMetrics, SessionList, completedSessions } from '@/features/dashboard/dashboard'
import { demoSessions } from '@/features/dashboard/demo'
import { previewPath } from './sections'
import { Shell } from './shell'

function Portal() {
  return (
    <main className="portal" id="contenido" tabIndex={-1}>
      <header className="portal-header"><Brand /><ThemePicker /></header>
      <div className="portal-grid">
        <section className="portal-hero">
          <div className="portal-hero-copy">
            <h1>Tu semana de <em>entrenamiento</em></h1>
            <p>Explora cómo organizar sesiones y consultar tu actividad deportiva.</p>
          </div>
        </section>
        <section className="panel portal-access">
          <h2>Demostración</h2>
          <p>El calendario y el registro de actividades usan una semana ficticia.</p>
          <Button asChild><Link to={previewPath()}>Abrir demostración</Link></Button>
        </section>
      </div>
    </main>
  )
}

function NotFound() {
  return (
    <section className="panel module not-found">
      <h1>Página no encontrada</h1>
      <Button asChild><Link to="/">Volver al inicio</Link></Button>
    </section>
  )
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#contenido" onClick={event => {
        event.preventDefault()
        document.getElementById('contenido')?.focus()
      }}>Saltar al contenido</a>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/vista-previa" element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="calendario" element={<section className="panel module">
            <h1>Calendario</h1><p>Semana de ejemplo</p><SessionList sessions={demoSessions} />
          </section>} />
          <Route path="actividades" element={<section className="panel module">
            <h1>Actividades</h1><p>Sesiones completadas</p><SessionList sessions={completedSessions} />
          </section>} />
          <Route path="rendimiento" element={<section>
            <div className="section-heading"><h1>Rendimiento</h1><span>Semana de ejemplo</span></div>
            <ActivityMetrics />
          </section>} />
          <Route path="configuracion" element={<section className="panel module">
            <h1>Configuración</h1><ThemePicker />
          </section>} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<main id="contenido" tabIndex={-1}><NotFound /></main>} />
      </Routes>
    </>
  )
}
