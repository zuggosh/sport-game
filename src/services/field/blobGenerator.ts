import type { Cell, ShapeGenerator } from './types'

/**
 * Неровности контура. Каждая волна добавляет `bumps` выступов по кругу,
 * `size` — их высота в долях радиуса. Пустой список даёт ровный круг.
 */
export const BLOB_WAVES = [
  { bumps: 2, size: 0.055 },
  { bumps: 3, size: 0.05 },
  { bumps: 5, size: 0.045 },
  { bumps: 7, size: 0.035 },
]

const NEIGHBOURS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]

/**
 * Произвольная форма, стремящаяся к окружности.
 * Растёт от центра: каждый раз берётся соседняя клетка, которая ближе всего
 * к центру с поправкой на волны. Поэтому поле всегда цельное.
 */
export const blobGenerator: ShapeGenerator = (cellCount, random) => {
  const waves = BLOB_WAVES.map((wave) => ({ ...wave, phase: random() * Math.PI * 2 }))

  const distance = ({ x, y }: Cell) => {
    const angle = Math.atan2(y, x)
    const radius = waves.reduce((r, w) => r + w.size * Math.sin(w.bumps * angle + w.phase), 1)
    return Math.hypot(x, y) / radius
  }

  const result: Cell[] = []
  const seen = new Set(['0,0'])
  const frontier = [{ cell: { x: 0, y: 0 }, distance: 0 }]

  while (result.length < cellCount) {
    let nearest = 0
    for (let i = 1; i < frontier.length; i++) {
      if (frontier[i].distance < frontier[nearest].distance) nearest = i
    }
    const [{ cell }] = frontier.splice(nearest, 1)
    result.push(cell)

    for (const [dx, dy] of NEIGHBOURS) {
      const next = { x: cell.x + dx, y: cell.y + dy }
      const key = `${next.x},${next.y}`
      if (seen.has(key)) continue
      seen.add(key)
      frontier.push({ cell: next, distance: distance(next) })
    }
  }
  return result
}
