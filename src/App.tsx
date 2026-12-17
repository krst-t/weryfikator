import { useCallback, useState } from 'react'
import { Desktop } from './os/Desktop'
import { SystemProvider } from './os/system/SystemProvider'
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

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen)

  const toMenu = useCallback(() => setScreen('menu'), [])
  const toBoot = useCallback(() => setScreen('boot'), [])
  const toLock = useCallback(() => setScreen('lock'), [])
  const toDesktop = useCallback(() => setScreen('desktop'), [])

  if (screen === 'menu') return <StartScreen onNewGame={toBoot} />

  // stan systemu (sieć, jasność, powiadomienia) żyje od uruchomienia do zamknięcia „komputera”
  return (
    <SystemProvider>
      {screen === 'boot' && <BootScreen onDone={toLock} />}
      {screen === 'lock' && <LockScreen onLoggedIn={toDesktop} onShutdown={toMenu} />}
      {screen === 'desktop' && <Desktop onLock={toLock} onRestart={toBoot} onShutdown={toMenu} />}
    </SystemProvider>
  )
}
