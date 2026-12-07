export interface Cell {
  x: number
  y: number
}

/**
 * Поле. Порядок клеток — это порядок закрашивания:
 * если закрашено N клеточек, то это первые N элементов `cells`.
 */
export interface Field {
  cols: number
  rows: number
  cells: Cell[]
}

/** Случайное число от 0 до 1, как Math.random. */
export type Random = () => number

/** Генератор решает, какой формы поле. Должен вернуть ровно `cellCount` разных клеток. */
export type ShapeGenerator = (cellCount: number, random: Random) => Cell[]

/** Решает, в каком порядке клетки закрашиваются. */
export type PaintOrder = (cells: Cell[], random: Random) => Cell[]
