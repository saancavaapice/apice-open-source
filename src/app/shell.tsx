import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { Link, NavLink, Outlet, matchPath, useLocation } from 'react-router'
import { Brand, ThemePicker } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { previewPath, sections } from './sections'

function Navigation({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  return (
    <nav className="navigation" aria-label="Secciones de Apice">
      {sections.map(({ slug, name, icon: Icon }) => (
        <NavLink key={name} to={previewPath(slug)} end onClick={onNavigate} aria-label={name} title={compact ? name : undefined}>
          <Icon size={18} aria-hidden="true" />
          {!compact && <span>{name}</span>}
        </NavLink>
      ))}
    </nav>
  )
}

export function Shell() {
  const [collapsed, setCollapsed] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const content = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const section = sections.find(({ slug }) => matchPath(previewPath(slug), pathname))
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose

  useEffect(() => {
    dialog.current?.close()
    content.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const mobile = matchMedia('(max-width: 850px)')
    function closeOnDesktop() {
      if (!mobile.matches) dialog.current?.close()
    }
    mobile.addEventListener('change', closeOnDesktop)
    return () => mobile.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <div className={collapsed ? 'workspace collapsed' : 'workspace'}>
      <aside className="sidebar">
        <Link className="sidebar-brand" to={previewPath()} aria-label="Inicio de Apice"><Brand compact={collapsed} /></Link>
        <Navigation compact={collapsed} />
        <Button variant="ghost" size="icon" className="collapse-button"
          aria-label={collapsed ? 'Expandir menú' : 'Plegar menú'} onClick={() => setCollapsed(!collapsed)}>
          <CollapseIcon size={19} />
        </Button>
      </aside>
      <dialog ref={dialog} className="drawer" aria-label="Menú de navegación"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="drawer-body">
          <div className="drawer-header">
            <Brand />
            <Button size="icon" variant="ghost" aria-label="Cerrar menú" onClick={() => dialog.current?.close()}><X size={20} /></Button>
          </div>
          <Navigation onNavigate={() => dialog.current?.close()} />
        </div>
      </dialog>
      <div className="workspace-body">
        <header className="topbar">
          <div className="topbar-location">
            <Button size="icon" variant="ghost" className="mobile-toggle" aria-label="Abrir menú"
              aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={22} /></Button>
            <span>{section?.name ?? 'Apice'}</span>
          </div>
          <div className="topbar-actions">
            <Link className="portal-link" to="/">Portal <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <ThemePicker />
          </div>
        </header>
        <main className="workspace-content" id="contenido" ref={content} tabIndex={-1}>
          <p className="preview-note"><span /> Demostración · datos ficticios</p>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
