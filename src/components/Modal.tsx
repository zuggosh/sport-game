import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { Icon } from './Icon'

interface Props {
  title: string
  tone?: 'plain' | 'victory' | 'defeat'
  /** Прижать к верху, чтобы экранная клавиатура не закрыла попап. */
  top?: boolean
  closeButton?: boolean
  /** Кнопка закрытия, Esc и «назад» на Android. */
  onClose: () => void
  children: ReactNode
}

export function Modal({ title, tone, top, closeButton, onClose, children }: Props) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className={`modal ${top ? 'modal--top' : ''} ${tone ? 'modal--centered' : ''}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="modal__header">
        <h2 id={titleId} className={`title ${tone && tone !== 'plain' ? `outcome outcome--${tone}` : ''}`}>
          {title}
        </h2>
        {closeButton && (
          <button type="button" className="icon-button" aria-label={t.close} onClick={onClose}>
            <Icon name="close" />
          </button>
        )}
      </div>
      {children}
    </dialog>
  )
}
