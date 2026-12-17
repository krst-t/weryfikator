import { useCallback, useEffect, useState } from 'react'
import type { AppId } from './apps'
import { ContextMenu } from './ContextMenu'
import { DesktopIcons } from './DesktopIcons'
import { StartMenu } from './StartMenu'
import { useSystem, type SysNotification } from './system/state'
import { Taskbar, type Panel } from './Taskbar'
import { NotificationCenter } from './tray/NotificationCenter'
import { QuickSettings } from './tray/QuickSettings'
import { Toast } from './tray/Toast'
import { Wallpaper } from './Wallpaper'
import './desktop.css'
import './tray/tray.css'

type Props = {
  onLock: () => void
  onRestart: () => void
  onShutdown: () => void
}

/** Tylko w trybie deweloperskim: ?ui=start|quick|wifi|calendar|hidden|ctx otwiera panel od razu (podgląd/zrzuty). */
const devUiRaw = import.meta.env.DEV ? new URLSearchParams(location.search).get('ui') : null
const devUi = devUiRaw === 'wifi' ? 'quick' : devUiRaw
const DEV_PANELS: Panel[] = ['start', 'quick', 'calendar', 'hidden']

/**
 * Ekran gry: pulpit Windows 11. Okna aplikacji jeszcze nie istnieją:
 * otwarcie aplikacji pokazuje tylko kursor „zajęty”, tak jak przy uruchamianiu w Windows.
 */
export function Desktop({ onLock, onRestart, onShutdown }: Props) {
  const sys = useSystem()
  const { notify, set, welcomed } = sys
  const [panel, setPanel] = useState<Panel | null>(DEV_PANELS.includes(devUi as Panel) ? (devUi as Panel) : null)
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(devUi === 'ctx' ? { x: 420, y: 220 } : null)
  const [busy, setBusy] = useState(false)

  const closeAll = useCallback(() => {
    setPanel(null)
    setCtx(null)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeAll])

  // pierwsza wiadomość od szefowej, chwilę po zalogowaniu
  useEffect(() => {
    if (welcomed) return
    const t = setTimeout(() => {
      set({ welcomed: true })
      notify({
        app: 'messenger',
        appName: 'Komunikator redakcji',
        title: 'Marta Zielińska (szefowa działu)',
        body: 'Cześć, witaj na pierwszej zmianie! Daj znać, jak się rozgościsz. Mam dla Ciebie pierwsze zgłoszenie.',
      })
    }, 4000)
    return () => clearTimeout(t)
  }, [welcomed, notify, set])

  const openApp = (_id: AppId) => {
    // TODO: tu będą otwierane okna aplikacji (src/apps/)
    closeAll()
    setBusy(true)
    setTimeout(() => setBusy(false), 1200)
  }

  const activateNotification = (n: SysNotification) => {
    if (n.app !== 'system') openApp(n.app)
    else closeAll()
  }

  const togglePanel = (p: Panel) => {
    setCtx(null)
    setPanel((cur) => (cur === p ? null : p))
  }

  return (
    <div
      className={`desktop${busy ? ' busy' : ''}`}
      onMouseDown={closeAll}
      onContextMenu={(e) => {
        e.preventDefault()
        setPanel(null)
        setCtx({ x: e.clientX, y: e.clientY })
      }}
    >
      <Wallpaper />
      <DesktopIcons onOpen={openApp} onBackgroundMouseDown={closeAll} />

      {/* tu w kolejnym etapie: warstwa okien aplikacji */}

      {ctx && <ContextMenu x={ctx.x} y={ctx.y} onClose={() => setCtx(null)} />}
      {panel === 'start' && <StartMenu onOpenApp={openApp} onLock={onLock} onRestart={onRestart} onShutdown={onShutdown} />}
      {panel === 'quick' && <QuickSettings onOpenSettings={() => openApp('settings')} initialPage={devUiRaw === 'wifi' ? 'wifi' : 'main'} />}
      {panel === 'calendar' && <NotificationCenter onActivate={activateNotification} />}
      {/* dymek nie przykrywa otwartego panelu; powiadomienie i tak trafia do centrum */}
      {panel === null && <Toast onActivate={activateNotification} />}

      <Taskbar panel={panel} onTogglePanel={togglePanel} onClosePanels={closeAll} onOpenApp={openApp} runningApps={[]} />
    </div>
  )
}
