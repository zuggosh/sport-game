import { describe, expect, it } from 'vitest'
import { createField } from '.'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

describe('createField', () => {
  it('создаёт цельное, почти круглое поле на 200 разных клеток', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const field = createField(200, 'blob', seeded(seed))
      const keys = new Set(field.cells.map((c) => `${c.x},${c.y}`))
      expect(keys.size).toBe(200)

      const [first] = field.cells
      const reached = new Set([`${first.x},${first.y}`])
      const queue = [first]
      for (let cell = queue.pop(); cell; cell = queue.pop()) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const next = { x: cell.x + dx, y: cell.y + dy }
          const key = `${next.x},${next.y}`
          if (keys.has(key) && !reached.has(key)) {
            reached.add(key)
            queue.push(next)
          }
        }
      }
      expect(reached.size).toBe(200)

      for (const side of [field.cols, field.rows]) {
        expect(side).toBeGreaterThanOrEqual(13)
        expect(side).toBeLessThanOrEqual(21)
      }
      expect(Math.min(...field.cells.map((c) => c.x))).toBe(0)
      expect(Math.max(...field.cells.map((c) => c.y))).toBe(field.rows - 1)
    }
  })

  it('работает с другим количеством клеток', () => {
    expect(createField(1).cells).toHaveLength(1)
    expect(createField(500).cells).toHaveLength(500)
  })
})
