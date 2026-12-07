import { useState } from 'react'
import { Button } from '../components/Button'
import { FieldView } from '../components/FieldView'
import { Icon } from '../components/Icon'
import { useI18n } from '../i18n'
import { formatDate, formatElapsed } from '../services/format'
import { loadHistory } from '../services/history'

interface Props {
  onBack: () => void
  onStart: () => void
}

export function HistoryScreen({ onBack, onStart }: Props) {
  const { t, locale } = useI18n()
  const [history] = useState(loadHistory)

  return (
    <main className="screen screen--history">
      <header className="history-header">
        <button type="button" className="icon-button" aria-label={t.back} onClick={onBack}>
          <Icon name="back" />
        </button>
        <h1 className="title">{t.history}</h1>
      </header>

      {history.length === 0 ? (
        <div className="empty">
          <h2 className="title">{t.emptyTitle}</h2>
          <p>{t.emptyText}</p>
          <Button onClick={onStart}>{t.startWorkout}</Button>
        </div>
      ) : (
        <ul className="history-list">
          {history.map((entry) => (
            <li key={entry.id} className="history-row">
              <FieldView className="field--small" field={entry.field} painted={entry.painted} />
              <div>
                <div className="number">
                  {entry.painted}/{entry.field.cells.length}
                </div>
                <div className={`history-row__outcome history-row__outcome--${entry.outcome}`}>
                  {t[entry.outcome]}
                </div>
                <div className="caption">{formatDate(entry.finishedAt, locale)}</div>
              </div>
              <div className="history-row__time">
                <div className="number">{formatElapsed(entry.elapsedMs)}</div>
                <div className="caption">{t.time}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
