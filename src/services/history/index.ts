import type { Field } from '../field'
import { isField } from '../field/isField'
import { elapsedMs, type GameSession, type Outcome } from '../game/session'
import { readJson, writeJson } from '../storage'

const KEY = 'v-kletku:history'

export interface HistoryEntry {
  id: string
  field: Field
  painted: number
  outcome: Outcome
  finishedAt: number
  elapsedMs: number
}

function isEntry(value: unknown): value is HistoryEntry {
  if (typeof value !== 'object' || value === null) return false
  const e = value as Partial<HistoryEntry>
  return (
    typeof e.id === 'string' &&
    isField(e.field) &&
    Number.isInteger(e.painted) &&
    (e.outcome === 'victory' || e.outcome === 'defeat') &&
    Number.isFinite(e.finishedAt) &&
    Number.isFinite(e.elapsedMs)
  )
}

/** Законченные тренировки, новые сверху. */
export function loadHistory(): HistoryEntry[] {
  const value = readJson(KEY)
  return Array.isArray(value) ? value.filter(isEntry) : []
}

/** Сохраняет законченную игру. Повторный вызов с той же игрой ничего не меняет. */
export function saveToHistory(session: GameSession): void {
  if (!session.outcome || session.finishedAt === null) return
  const history = loadHistory()
  if (history.some((e) => e.id === session.id)) return
  writeJson(KEY, [
    {
      id: session.id,
      field: session.field,
      painted: session.painted,
      outcome: session.outcome,
      finishedAt: session.finishedAt,
      elapsedMs: elapsedMs(session, session.finishedAt),
    } satisfies HistoryEntry,
    ...history,
  ])
}
