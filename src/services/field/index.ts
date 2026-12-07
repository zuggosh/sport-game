import { blobGenerator } from './blobGenerator'
import { spreadOrder } from './spreadOrder'
import type { Field, Random, ShapeGenerator } from './types'

export type { Cell, Field } from './types'

/** Новый алгоритм поля: напиши ShapeGenerator, добавь сюда и выбери в config/game.ts. */
const generators = {
  blob: blobGenerator,
} satisfies Record<string, ShapeGenerator>

export type GeneratorName = keyof typeof generators

export function createField(
  cellCount: number,
  generator: GeneratorName = 'blob',
  random: Random = Math.random,
): Field {
  const shape = generators[generator](cellCount, random)
  const xs = shape.map((c) => c.x)
  const ys = shape.map((c) => c.y)
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const moved = shape.map((c) => ({ x: c.x - minX, y: c.y - minY }))

  return {
    cols: Math.max(...xs) - minX + 1,
    rows: Math.max(...ys) - minY + 1,
    cells: spreadOrder(moved, random),
  }
}
