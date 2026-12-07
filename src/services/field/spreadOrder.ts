import type { PaintOrder } from './types'

/** Насколько рваный край у закрашенной области, в клетках. */
const RAGGEDNESS = 1.6

/** Краска растекается от случайной клетки на краю поля. */
export const spreadOrder: PaintOrder = (cells, random) => {
  if (cells.length === 0) return []
  const centerX = cells.reduce((sum, c) => sum + c.x, 0) / cells.length
  const centerY = cells.reduce((sum, c) => sum + c.y, 0) / cells.length
  const angle = random() * Math.PI * 2
  const radius = Math.sqrt(cells.length / Math.PI) * 0.9
  const startX = centerX + Math.cos(angle) * radius
  const startY = centerY + Math.sin(angle) * radius

  return cells
    .map((cell) => ({
      cell,
      order: Math.hypot(cell.x - startX, cell.y - startY) + random() * RAGGEDNESS,
    }))
    .sort((a, b) => a.order - b.order)
    .map(({ cell }) => cell)
}
