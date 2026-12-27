import { useCallback, useReducer, useState } from 'react'
import { APPS, type AppId } from './os/apps'
import { Desktop } from './os/Desktop'
import { SystemProvider } from './os/system/SystemProvider'
import { SHIFT_START, setGameNow } from './game/clock'
import { loadShift } from './game/save'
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
  // nowa sesja = nowa albo wznowiona zmiana; ponowne uruchomienie i wylogowanie w systemie jej nie przerywają
  const [session, setSession] = useState({ id: 0, resume: false })
  const activeApp = windows.wins.find((w) => w.id === windows.active)?.app

  const toMenu = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setScreen('menu')
  }, [])
  const start = useCallback((resume: boolean) => {
    const saved = resume ? loadShift() : null
    setGameNow(saved?.at ?? SHIFT_START)
    dispatchWindows({ type: 'reset' })
    setSession((s) => ({ id: s.id + 1, resume: saved !== null }))
    setScreen('boot')
  }, [])
  const newShift = useCallback(() => start(false), [start])
  const restart = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setScreen('boot')
  }, [])
  const toLock = useCallback(() => setScreen('lock'), [])
  const signOut = useCallback(() => {
    dispatchWindows({ type: 'reset' })
    setScreen('lock')
  }, [])
  const toDesktop = useCallback(() => setScreen('desktop'), [])

  if (screen === 'menu') return <StartScreen onNewGame={newShift} onContinue={() => start(true)} />

  // stan systemu (sieć, jasność, powiadomienia) żyje od uruchomienia do zamknięcia „komputera”
  return (
    <SystemProvider>
      <GameProvider
        key={session.id}
        resume={session.resume}
        onNewShift={newShift}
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
            onRestart={restart}
            onShutdown={toMenu}
          />
        )}
      </GameProvider>
    </SystemProvider>
  )
}
