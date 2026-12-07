import type { Field } from './types'

/** Проверка данных, прочитанных из localStorage. */
export function isField(value: unknown): value is Field {
  if (typeof value !== 'object' || value === null) return false
  const field = value as Partial<Field>
  return (
    Number.isInteger(field.cols) &&
    Number.isInteger(field.rows) &&
    Array.isArray(field.cells) &&
    field.cells.length > 0 &&
    field.cells.every((c) => Number.isInteger(c?.x) && Number.isInteger(c?.y))
  )
}
