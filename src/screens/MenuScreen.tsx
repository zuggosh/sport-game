import { useState } from 'react'
import { Button } from '../components/Button'
import { FieldOnPaper } from '../components/FieldView'
import { Icon } from '../components/Icon'
import { Modal } from '../components/Modal'
import { GAME_CONFIG } from '../config/game'
import { LANGUAGES, useI18n, type Language } from '../i18n'
import { createField } from '../services/field'

interface Props {
  onStart: () => void
  onHistory: () => void
  onLanguageChange: (language: Language) => void
}

export function MenuScreen({ onStart, onHistory, onLanguageChange }: Props) {
  const { t, name, language } = useI18n()
  const [field] = useState(() => createField(GAME_CONFIG.cellCount, GAME_CONFIG.fieldGenerator))
  const [choosingLanguage, setChoosingLanguage] = useState(false)

  return (
    <main className="screen">
      <header className="menu-header">
        <button
          type="button"
          className="small-button"
          aria-label={`${t.language}: ${name}`}
          onClick={() => setChoosingLanguage(true)}
        >
          {name}
          <Icon name="down" />
        </button>
        <h1 className="logo">{t.appName}</h1>
        <p>{t.tagline(GAME_CONFIG.durationMs / 60_000, GAME_CONFIG.cellCount)}</p>
      </header>

      <FieldOnPaper field={field} painted={Math.round(field.cells.length * 0.6)} />

      <div className="actions">
        <Button onClick={onStart}>{t.startWorkout}</Button>
        <Button variant="secondary" onClick={onHistory}>
          {t.history}
        </Button>
      </div>

      {choosingLanguage && (
        <Modal title={t.language} closeButton onClose={() => setChoosingLanguage(false)}>
          <div className="modal__body">
            {(Object.keys(LANGUAGES) as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                className="option"
                aria-pressed={code === language}
                onClick={() => {
                  onLanguageChange(code)
                  setChoosingLanguage(false)
                }}
              >
                {LANGUAGES[code].name}
                {code === language && <Icon name="check" />}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </main>
  )
}
