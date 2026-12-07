import { useEffect, useState } from 'react'
import { AttackModal } from '../components/AttackModal'
import { Button } from '../components/Button'
import { FieldOnPaper } from '../components/FieldView'
import { Icon } from '../components/Icon'
import { Modal } from '../components/Modal'
import { useNow } from '../hooks/useNow'
import { useWakeLock } from '../hooks/useWakeLock'
import { useI18n } from '../i18n'
import { formatElapsed, formatRemaining } from '../services/format'
import { clearActiveSession, saveActiveSession } from '../services/game/activeSession'
import { attack, elapsedMs, remainingMs, tick, type GameSession } from '../services/game/session'
import { saveToHistory } from '../services/history'

interface Props {
  initialSession: GameSession
  onExit: () => void
}

export function GameScreen({ initialSession, onExit }: Props) {
  const { t } = useI18n()
  const [saved, setSaved] = useState(initialSession)
  const [popup, setPopup] = useState<'attack' | 'exit' | null>(null)
  const now = useNow(saved.outcome === null)

  // Поражение наступает само, как только выходит время.
  const session = tick(saved, now)
  const { field, painted, outcome } = session
  const total = field.cells.length

  useWakeLock(outcome === null)

  useEffect(() => {
    if (outcome) {
      saveToHistory(session)
      clearActiveSession()
    } else {
      saveActiveSession(saved)
    }
    // Пока игра идёт, сохранять нужно только после атаки, а не на каждый тик таймера.
    // Законченная игра больше не меняется.
  }, [saved, outcome])

  const exit = () => {
    clearActiveSession()
    onExit()
  }

  return (
    <main className="screen">
      <header className="game-header">
        <div role="timer">
          <div className="caption">{t.timeLeft}</div>
          <div className={`big-number ${outcome === 'defeat' ? 'big-number--defeat' : ''}`}>
            {formatRemaining(remainingMs(session, now))}
          </div>
        </div>
        <div className="game-header__score">
          <div className="caption">{t.cellsPainted}</div>
          <div className="big-number">
            {painted}/{total}
          </div>
        </div>
      </header>

      <button type="button" className="small-button exit-button" onClick={() => setPopup('exit')}>
        <Icon name="back" />
        {t.exit}
      </button>

      <FieldOnPaper
        field={field}
        painted={painted}
        highlighted={outcome === 'victory' ? 0 : session.lastAttack}
        label={t.fieldLabel(painted, total)}
      />

      <div className="actions">
        <Button variant="attack" onClick={() => setPopup('attack')}>
          {t.attack}
        </Button>
      </div>

      {!outcome && popup === 'attack' && (
        <AttackModal
          cellsLeft={total - painted}
          onClose={() => setPopup(null)}
          onConfirm={(amount) => {
            setSaved(attack(saved, amount, Date.now()))
            setPopup(null)
          }}
        />
      )}

      {!outcome && popup === 'exit' && (
        <Modal title={t.exitTitle} tone="plain" onClose={() => setPopup(null)}>
          <div className="modal__body">
            <p>{t.exitText}</p>
            <Button data-autofocus onClick={() => setPopup(null)}>
              {t.continue}
            </Button>
            <Button variant="secondary" onClick={exit}>
              {t.exit}
            </Button>
          </div>
        </Modal>
      )}

      {outcome && (
        <Modal title={t[outcome]} tone={outcome} onClose={onExit}>
          <div className="modal__body">
            <p>
              {outcome === 'victory'
                ? t.victoryText(formatElapsed(elapsedMs(session, now)))
                : t.defeatText(painted, total)}
            </p>
            <Button onClick={onExit}>{t.toMenu}</Button>
          </div>
        </Modal>
      )}
    </main>
  )
}
