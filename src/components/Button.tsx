import type { ComponentProps } from 'react'

interface Props extends ComponentProps<'button'> {
  variant?: 'primary' | 'attack' | 'secondary'
}

export function Button({ variant = 'primary', type = 'button', ...props }: Props) {
  return <button type={type} className={`button button--${variant}`} {...props} />
}
