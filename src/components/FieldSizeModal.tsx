import { useState } from 'react'
import { GAME_CONFIG } from '../config/game'
import { useI18n } from '../i18n'
import { onlyDigits } from '../services/digits'
import { Button } from './Button'
import { Modal } from './Modal'

interface Props {
  onStart: (cellCount: number) => void
  onClose: () => void
}

const { cellCountOptions, minCellCount, maxCellCount } = GAME_CONFIG

/** Спрашивает размер поля перед игрой. Своё число важнее выбранного варианта. */
export function FieldSizeModal({ onStart, onClose }: Props) {
  const { t } = useI18n()
  const [option, setOption] = useState<number>(cellCountOptions[0])
  const [custom, setCustom] = useState('')

  const cellCount = custom ? Number(custom) : option
  const tooMany = cellCount > maxCellCount
  const valid = cellCount >= minCellCount && !tooMany

  return (
    <Modal title={t.sizeTitle} top closeButton onClose={onClose}>
      <form
        className="modal__body"
        onSubmit={(event) => {
          event.preventDefault()
          if (valid) onStart(cellCount)
        }}
      >
        <p>{t.sizeQuestion}</p>
        <div className="size-options">
          {cellCountOptions.map((count) => (
            <button
              key={count}
              type="button"
              className="size-option number"
              aria-pressed={!custom && count === option}
              onClick={() => {
                setOption(count)
                setCustom('')
              }}
            >
              {count}
            </button>
          ))}
        </div>
        <input
          className="size-input"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          enterKeyHint="go"
          placeholder={t.customSize}
          aria-label={t.customSize}
          aria-describedby="size-limits"
          aria-invalid={tooMany}
          value={custom}
          onChange={(event) => setCustom(onlyDigits(event.target.value))}
        />
        <p id="size-limits" className={`caption ${tooMany ? 'caption--error' : ''}`}>
          {t.sizeLimits(minCellCount, maxCellCount)}
        </p>
        <Button type="submit" data-autofocus disabled={!valid}>
          {t.start}
        </Button>
      </form>
    </Modal>
  )
}
