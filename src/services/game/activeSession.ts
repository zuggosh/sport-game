import { isField } from '../field/isField'
import { readJson, removeKey, writeJson } from '../storage'
import type { GameSession } from './session'

const KEY = 'v-kletku:active'

/**
 * Идущая тренировка. Телефон может выгрузить вкладку, пока экран погашен,
 * поэтому после перезагрузки игра продолжается с того же места.
 */
export function loadActiveSession(): GameSession | null {
  const value = readJson(KEY) as Partial<GameSession> | null
  const valid =
    value &&
    typeof value.id === 'string' &&
    isField(value.field) &&
    Number.isInteger(value.painted) &&
    Number.isInteger(value.lastAttack) &&
    Number.isFinite(value.startedAt) &&
    Number.isFinite(value.durationMs) &&
    value.outcome === null
  return valid ? (value as GameSession) : null
}

export function saveActiveSession(session: GameSession): void {
  writeJson(KEY, session)
}

export function clearActiveSession(): void {
  removeKey(KEY)
}
