import { useCallback, useReducer, useState } from 'react'
import { APPS, type AppId } from './os/apps'
import { Desktop } from './os/Desktop'
import { SystemProvider } from './os/system/SystemProvider'
import { GameProvider } from './game/GameProvider'
import { NO_WINDOWS, windowsReducer, workArea, type WindowsState } from './os/windows/state'
import { BootScreen } from './screens/BootScreen'
import { LockScreen } from './screens/LockScreen'
import { StartScreen } from './screens/StartScreen'

/** Przepływ ekranów: menu gry → rozruch systemu → blokada/logowanie → pulpit. */
type Screen = 'menu' | 'boot' | 'lock' | 'desktop'

const SCREENS: Screen[] = ['menu', 'boot', 'lock', 'desktop']

/** Tylko w trybie deweloperskim: ?screen=desktop otwiera od razu wybrany ekran. */
function initialScreen(): Screen {
  if (!import.meta.env.DEV) return 'menu'
  const s = new URLSearchParams(location.search).get('screen') as Screen | null
  return s && SCREENS.includes(s) ? s : 'menu'
}

/** Tylko w trybie deweloperskim: ?app=edge,explorer otwiera od razu okna aplikacji, a ?url= adres w Edge. */
function initialWindows(): WindowsState {
  if (!import.meta.env.DEV) return NO_WINDOWS
  const query = new URLSearchParams(location.search)
  const ids = query.get('app')?.split(',') ?? []
  const url = query.get('url') ?? undefined
  return ids
    .filter((id): id is AppId => Object.hasOwn(APPS, id))
    .reduce((s, app) => windowsReducer(s, { type: 'open', app, area: workArea(), params: { url } }), NO_WINDOWS)
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen)
  // okna są tutaj, a nie w <Desktop>, żeby przetrwały zablokowanie ekranu
  const [windows, dispatchWindows] = useReducer(windowsReducer, null, initialWindows)
  // każde uruchomienie systemu i każde logowanie po wylogowaniu zaczyna nową zmianę
  const [session, setSession] = useState(0)
  const activeApp = windows.wins.find((w) => w.id === windows.active)?.app

  const toMenu = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setScreen('menu')
  }, [])
  const toBoot = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setSession((n) => n + 1)
    setScreen('boot')
  }, [])
  const toLock = useCallback(() => setScreen('lock'), [])
  const signOut = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setSession((n) => n + 1)
    setScreen('lock')
  }, [])
  const toDesktop = useCallback(() => setScreen('desktop'), [])

  if (screen === 'menu') return <StartScreen onNewGame={toBoot} />

  // stan systemu (sieć, jasność, powiadomienia) żyje od uruchomienia do zamknięcia „komputera”
  return (
    <SystemProvider>
      <GameProvider
        key={session}
        paused={screen !== 'desktop'}
        chatVisible={screen === 'desktop' && activeApp === 'messenger'}
      >
        {screen === 'boot' && <BootScreen onDone={toLock} />}
        {screen === 'lock' && <LockScreen onLoggedIn={toDesktop} onShutdown={toMenu} />}
        {screen === 'desktop' && (
          <Desktop
            windows={windows}
            dispatchWindows={dispatchWindows}
            onLock={toLock}
            onSignOut={signOut}
            onRestart={toBoot}
            onShutdown={toMenu}
          />
        )}
      </GameProvider>
    </SystemProvider>
  )
}
