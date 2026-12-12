import assert from 'node:assert/strict'
import test from 'node:test'
import { demoSessions, formatSession, summarize } from '../src/features/dashboard/demo.ts'

test('aggregates completed fictional sessions and handles an empty selection', () => {
  const completed = demoSessions.filter(session => session.completed)
  assert.deepEqual(summarize(completed), { count: 2, minutes: 75, kilometers: 14 })
  assert.deepEqual(summarize([]), { count: 0, minutes: 0, kilometers: 0 })
})

test('formats sessions with and without distance', () => {
  assert.equal(formatSession(demoSessions[0]), '30 min · 2 km')
  assert.equal(formatSession(demoSessions[2]), '20 min')
})
