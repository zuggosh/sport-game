import { memo, type CSSProperties } from 'react'
import type { Cell, Field } from '../services/field'

interface Props {
  field: Field
  painted: number
  /** Сколько последних закрашенных клеточек подсветить. */
  highlighted?: number
  label?: string
  className?: string
}

const square = ({ x, y }: Cell, inset: number) => {
  const side = 1 - inset * 2
  return `M${x + inset} ${y + inset}h${side}v${side}h${-side}z`
}

const squares = (cells: Cell[], inset = 0) => cells.map((c) => square(c, inset)).join('')

function outline(cells: Cell[]) {
  const keys = new Set(cells.map((c) => `${c.x},${c.y}`))
  const has = (x: number, y: number) => keys.has(`${x},${y}`)
  let path = ''
  for (const { x, y } of cells) {
    if (!has(x, y - 1)) path += `M${x} ${y}h1`
    if (!has(x, y + 1)) path += `M${x} ${y + 1}h1`
    if (!has(x - 1, y)) path += `M${x} ${y}v1`
    if (!has(x + 1, y)) path += `M${x + 1} ${y}v1`
  }
  return path
}

export const FieldView = memo(function FieldView({
  field,
  painted,
  highlighted = 0,
  label,
  className = '',
}: Props) {
  const { cells, cols, rows } = field
  const settled = painted - highlighted
  return (
    <svg
      className={`field ${className}`}
      style={{ '--cols': cols, '--rows': rows } as CSSProperties}
      viewBox={`0 0 ${cols} ${rows}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path className="field__cells" d={squares(cells)} />
      <path className="field__painted" d={squares(cells.slice(0, settled), 0.07)} />
      <path key={painted} className="field__fresh" d={squares(cells.slice(settled, painted), 0.07)} />
      <path className="field__outline" d={outline(cells)} />
    </svg>
  )
})

/** Поле на тетрадном листе: линии листа совпадают с линиями поля. */
export function FieldOnPaper(props: Props) {
  const { cols, rows } = props.field
  return (
    <div className="paper">
      <div className="paper__sheet" style={{ '--cols': cols, '--rows': rows } as CSSProperties}>
        <FieldView {...props} />
      </div>
    </div>
  )
}
