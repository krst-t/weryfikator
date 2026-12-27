import type { ComponentProps } from 'react'
import { GameProvider } from '../game/GameProvider'
import { Desktop } from '../os/Desktop'
import { SystemProvider } from '../os/system/SystemProvider'
import { BootScreen } from './BootScreen'
import { LockScreen } from './LockScreen'

type Props = Omit<ComponentProps<typeof Desktop>, 'onShutdown'> & {
  screen: 'boot' | 'lock' | 'desktop'
  session: { id: number; resume: boolean }
  chatActive: boolean
  onNewShift: () => void
  onDesktop: () => void
  onMenu: () => void
}

/** „Komputer” gracza: wszystko poza menu gry. Wczytuje się osobno, bo zawiera całą treść spraw i aplikacje. */
export default function Computer({ screen, session, chatActive, onNewShift, onDesktop, onMenu, ...desktop }: Props) {
  // stan systemu (sieć, jasność, powiadomienia) żyje od uruchomienia do zamknięcia „komputera”
  return (
    <SystemProvider>
      <GameProvider
        key={session.id}
        resume={session.resume}
        onNewShift={onNewShift}
        paused={screen !== 'desktop'}
        chatVisible={screen === 'desktop' && chatActive}
      >
        {screen === 'boot' && <BootScreen onDone={desktop.onLock} />}
        {screen === 'lock' && <LockScreen onLoggedIn={onDesktop} onShutdown={onMenu} />}
        {screen === 'desktop' && <Desktop {...desktop} onShutdown={onMenu} />}
      </GameProvider>
    </SystemProvider>
  )
}
