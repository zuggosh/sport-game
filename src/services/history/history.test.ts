import { beforeEach, expect, it, vi } from 'vitest'
import { loadHistory, saveToHistory } from '.'
import { attack, createSession, tick } from '../game/session'

beforeEach(() => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  })
})

it('сохраняет законченные игры один раз, новые сверху', () => {
  const lost = tick(attack(createSession(200, 0), 100, 5), 30 * 60_000)
  const won = attack(createSession(200, 5_000_000), 200, 5_060_000)
  saveToHistory(lost)
  saveToHistory(won)
  saveToHistory(won)
  const history = loadHistory()
  expect(history.map((e) => [e.outcome, e.painted, e.elapsedMs])).toEqual([
    ['victory', 200, 60_000],
    ['defeat', 100, 1_800_000],
  ])
  expect(history[1].field).toEqual(lost.field)
})

it('не сохраняет прерванную игру', () => {
  saveToHistory(attack(createSession(200, 0), 100, 5))
  expect(loadHistory()).toEqual([])
})

it('переживает испорченные данные', () => {
  localStorage.setItem('v-kletku:history', '{oops')
  expect(loadHistory()).toEqual([])
  localStorage.setItem('v-kletku:history', '[{"id":"x"}]')
  expect(loadHistory()).toEqual([])
})
