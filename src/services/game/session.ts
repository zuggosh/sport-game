import { GAME_CONFIG } from '../../config/game'
import { createField, type Field } from '../field'

export type Outcome = 'victory' | 'defeat'

export interface GameSession {
  id: string
  field: Field
  painted: number
  /** Сколько клеточек закрасила последняя атака. */
  lastAttack: number
  startedAt: number
  durationMs: number
  outcome: Outcome | null
  finishedAt: number | null
}

export function createSession(cellCount: number, now: number): GameSession {
  return {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    field: createField(cellCount, GAME_CONFIG.fieldGenerator),
    painted: 0,
    lastAttack: 0,
    startedAt: now,
    durationMs: GAME_CONFIG.durationMs,
    outcome: null,
    finishedAt: null,
  }
}

export function remainingMs(session: GameSession, now: number): number {
  const end = session.finishedAt ?? now
  return Math.min(session.durationMs, Math.max(0, session.startedAt + session.durationMs - end))
}

export function elapsedMs(session: GameSession, now: number): number {
  return session.durationMs - remainingMs(session, now)
}

/** Завершает игру поражением, если время вышло. */
export function tick(session: GameSession, now: number): GameSession {
  if (session.outcome || remainingMs(session, now) > 0) return session
  return { ...session, outcome: 'defeat', finishedAt: session.startedAt + session.durationMs }
}

/** Закрашивает клеточки. Если число больше остатка, закрашивается весь остаток. */
export function attack(session: GameSession, amount: number, now: number): GameSession {
  const current = tick(session, now)
  if (current.outcome || !Number.isInteger(amount) || amount <= 0) return current

  const total = current.field.cells.length
  const painted = Math.min(total, current.painted + amount)
  const won = painted === total
  return {
    ...current,
    painted,
    lastAttack: painted - current.painted,
    outcome: won ? 'victory' : null,
    finishedAt: won ? now : null,
  }
}
