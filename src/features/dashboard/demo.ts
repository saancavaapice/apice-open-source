export const demoSessions = [
  { id: 'caminar', day: 'Lunes', name: 'Caminata suave', minutes: 30, kilometers: 2, completed: true },
  { id: 'pedalear', day: 'Miércoles', name: 'Ciclismo recreativo', minutes: 45, kilometers: 12, completed: true },
  { id: 'movilidad', day: 'Viernes', name: 'Movilidad general', minutes: 20, kilometers: 0, completed: false },
  { id: 'correr', day: 'Domingo', name: 'Trote suave', minutes: 25, kilometers: 3, completed: false },
] as const

export type Session = (typeof demoSessions)[number]

export function summarize(sessions: readonly Session[]) {
  return sessions.reduce((total, session) => ({
    count: total.count + 1,
    minutes: total.minutes + session.minutes,
    kilometers: total.kilometers + session.kilometers,
  }), { count: 0, minutes: 0, kilometers: 0 })
}

export function formatSession(session: Session) {
  const duration = `${session.minutes} min`
  return session.kilometers ? `${duration} · ${session.kilometers} km` : duration
}
