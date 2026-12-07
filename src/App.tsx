import { useEffect, useState } from 'react'
import { LanguageContext, loadLanguage, saveLanguage } from './i18n'
import { GameScreen } from './screens/GameScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { MenuScreen } from './screens/MenuScreen'
import { loadActiveSession } from './services/game/activeSession'
import { createSession, type GameSession } from './services/game/session'

type Screen = { name: 'menu' } | { name: 'history' } | { name: 'game'; session: GameSession }

function firstScreen(): Screen {
  const session = loadActiveSession()
  return session ? { name: 'game', session } : { name: 'menu' }
}

export function App() {
  const [language, setLanguage] = useState(loadLanguage)
  const [screen, setScreen] = useState(firstScreen)

  useEffect(() => {
    document.documentElement.lang = language
    saveLanguage(language)
  }, [language])

  const openMenu = () => setScreen({ name: 'menu' })
  const startGame = () => setScreen({ name: 'game', session: createSession(Date.now()) })

  return (
    <LanguageContext value={language}>
      {screen.name === 'menu' && (
        <MenuScreen
          onStart={startGame}
          onHistory={() => setScreen({ name: 'history' })}
          onLanguageChange={setLanguage}
        />
      )}
      {screen.name === 'game' && (
        <GameScreen key={screen.session.id} initialSession={screen.session} onExit={openMenu} />
      )}
      {screen.name === 'history' && <HistoryScreen onBack={openMenu} onStart={startGame} />}
    </LanguageContext>
  )
}
