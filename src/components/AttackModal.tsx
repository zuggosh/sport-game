import { useState } from 'react'
import { useI18n } from '../i18n'
import { Button } from './Button'
import { Modal } from './Modal'

interface Props {
  cellsLeft: number
  onConfirm: (amount: number) => void
  onClose: () => void
}

/** Оставляет только цифры, без нулей в начале. */
const onlyDigits = (text: string) => text.replace(/\D/g, '').replace(/^0+/, '').slice(0, 4)

export function AttackModal({ cellsLeft, onConfirm, onClose }: Props) {
  const { t } = useI18n()
  const [value, setValue] = useState('')

  return (
    <Modal title={t.attackTitle} top closeButton onClose={onClose}>
      <form
        className="modal__body"
        onSubmit={(event) => {
          event.preventDefault()
          if (value) onConfirm(Number(value))
        }}
      >
        <label htmlFor="attack-amount">{t.attackQuestion}</label>
        <input
          id="attack-amount"
          className="number-input"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          enterKeyHint="done"
          data-autofocus
          aria-describedby="attack-left"
          value={value}
          onChange={(event) => setValue(onlyDigits(event.target.value))}
        />
        <p id="attack-left" className="caption">
          {t.notPainted(cellsLeft)}
        </p>
        <Button type="submit" variant="attack" disabled={!value}>
          {t.confirm}
        </Button>
      </form>
    </Modal>
  )
}
