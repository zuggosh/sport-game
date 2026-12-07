import { describe, expect, it } from 'vitest'
import { attack, createSession, elapsedMs, remainingMs, tick } from './session'

const START = 1_000_000
const MIN = 60_000

describe('игровая сессия', () => {
  it('начинается с 30 минут и 200 пустых клеточек', () => {
    const s = createSession(200, START)
    expect(remainingMs(s, START)).toBe(30 * MIN)
    expect(s.field.cells).toHaveLength(200)
    expect(s.painted).toBe(0)
  })

  it('создаёт поле выбранного размера', () => {
    for (const size of [10, 250, 400, 1000]) {
      const s = createSession(size, START)
      expect(s.field.cells).toHaveLength(size)
      expect(attack(s, size, START + 1).outcome).toBe('victory')
      expect(attack(s, size - 1, START + 1).outcome).toBeNull()
    }
  })

  it('атаки складываются и приводят к победе, время замирает', () => {
    let s = attack(createSession(200, START), 60, START + MIN)
    s = attack(s, 65, START + 2 * MIN)
    expect(s).toMatchObject({ painted: 125, lastAttack: 65, outcome: null })
    s = attack(s, 75, START + 20 * MIN)
    expect(s).toMatchObject({ painted: 200, outcome: 'victory' })
    expect(elapsedMs(s, START + 29 * MIN)).toBe(20 * MIN)
  })

  it('число больше остатка закрашивает только остаток', () => {
    const s = attack(attack(createSession(200, START), 190, START), 999, START + 1)
    expect(s).toMatchObject({ painted: 200, lastAttack: 10, outcome: 'victory' })
  })

  it('не принимает ноль, отрицательные и дробные числа', () => {
    const s = createSession(200, START)
    for (const n of [0, -5, 1.5, NaN]) expect(attack(s, n, START).painted).toBe(0)
  })

  it('через 30 минут наступает поражение, и атаковать уже нельзя', () => {
    const s = attack(createSession(200, START), 50, START)
    expect(tick(s, START + 30 * MIN - 1).outcome).toBeNull()
    const late = attack(s, 150, START + 31 * MIN)
    expect(late).toMatchObject({ painted: 50, outcome: 'defeat' })
    expect(elapsedMs(late, START + 99 * MIN)).toBe(30 * MIN)
  })
})
