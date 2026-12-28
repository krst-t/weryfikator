import { useCallback, useEffect, useState, type Dispatch } from 'react'
import { APPS, type AppId } from './apps'
import { useGameUnread } from '../game/state'
import { EDGE_OPEN_URL, OsContext, type EdgeOpenUrlDetail, type OsApi } from './os'
import { ContextMenu, type MenuAnchor, type MenuItem } from './ContextMenu'
import { DesktopIcons } from './DesktopIcons'
import { desktopMenu, startButtonMenu, taskbarAppMenu, taskbarMenu } from './menus'
import { SnipOverlay } from './snip/SnipOverlay'
import { StartMenu } from './StartMenu'
import { useSystem, type SysNotification } from './system/state'
import { Taskbar, type Panel, type TaskbarMenuTarget } from './Taskbar'
import { NotificationCenter } from './tray/NotificationCenter'
import { QuickSettings } from './tray/QuickSettings'
import { Toast } from './tray/Toast'
import { Wallpaper } from './Wallpaper'
import { createsWindow, groupWindows, taskbarClickAction, workArea, type WindowsAction, type WindowsState } from './windows/state'
import { WindowLayer } from './windows/WindowLayer'
import './desktop.css'
import './tray/tray.css'

type Props = {
  windows: WindowsState
  dispatchWindows: Dispatch<WindowsAction>
  onLock: () => void
  onSignOut: () => void
  onRestart: () => void
  onShutdown: () => void
}

/** Tylko w trybie deweloperskim: ?ui=start|quick|wifi|calendar|hidden|ctx otwiera panel od razu (podgląd/zrzuty). */
const devUiRaw = import.meta.env.DEV ? new URLSearchParams(location.search).get('ui') : null
const devUi = devUiRaw === 'wifi' ? 'quick' : devUiRaw
const DEV_PANELS: Panel[] = ['start', 'quick', 'calendar', 'hidden']

type Menu = { target: 'desktop' | TaskbarMenuTarget; anchor: MenuAnchor }

/** Ekran gry: pulpit Windows 11 z oknami aplikacji. */
export function Desktop({ windows, dispatchWindows, onLock, onSignOut, onRestart, onShutdown }: Props) {
  const sys = useSystem()
  const { set } = sys
  const unread = useGameUnread()
  const [panel, setPanel] = useState<Panel | null>(DEV_PANELS.includes(devUi as Panel) ? (devUi as Panel) : null)
  const [ctx, setCtx] = useState<Menu | null>(
    devUi === 'ctx' ? { target: 'desktop', anchor: { from: 'cursor', x: 420, y: 220 } } : null,
  )
  const [busy, setBusy] = useState(false)

  const [snipping, setSnipping] = useState(false)

  const closeAll = useCallback(() => {
    setPanel(null)
    setCtx(null)
  }, [])

  const { hideToast } = sys
  const startSnip = useCallback(() => {
    closeAll()
    // dymek z poprzedniego wycinka nie może przykrywać treści przy następnym
    hideToast()
    setSnipping(true)
  }, [closeAll, hideToast])
  const stopSnip = useCallback(() => setSnipping(false), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
      // Win+Shift+S przechwytuje sam Windows, więc w grze działa też Ctrl+Shift+S
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyS') {
        e.preventDefault()
        startSnip()
      }
    }
    // przeglądarka zgłasza klawisz Print Screen dopiero przy puszczeniu
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') startSnip()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [closeAll, startSnip])

  // kursor „zajęty” przez chwilę po uruchomieniu aplikacji
  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => setBusy(false), 600)
    return () => clearTimeout(t)
  }, [busy])

  const runWindowAction = (action: WindowsAction) => {
    // Narzędzie Wycinanie nie ma okna: zamiast niego przyciemnia ekran
    if ('app' in action && action.app === 'snip') return startSnip()
    closeAll()
    if (createsWindow(windows, action)) setBusy(true)
    dispatchWindows(action)
  }

  const openApp = (app: AppId) => runWindowAction({ type: 'open', app, area: workArea() })

  const focusDesktop = () => {
    closeAll()
    dispatchWindows({ type: 'blur' })
  }

  const showDesktop = () => runWindowAction({ type: 'showDesktop' })

  const os: OsApi = {
    openApp: (app, params) => runWindowAction({ type: 'open', app, area: workArea(), params }),
    openUrl: (url) => {
      const edge = windows.wins.filter((w) => w.app === 'edge').sort((a, b) => b.z - a.z)[0]
      if (!edge) return runWindowAction({ type: 'open', app: 'edge', area: workArea(), params: { url } })
      runWindowAction({ type: 'focus', id: edge.id })
      window.dispatchEvent(new CustomEvent<EdgeOpenUrlDetail>(EDGE_OPEN_URL, { detail: { id: edge.id, url } }))
    },
    startSnip,
    windows: windows.wins.map((w) => ({ id: w.id, app: w.app, title: w.title ?? APPS[w.app].name })),
    closeWindow: (id) => dispatchWindows({ type: 'close', id }),
  }

  const menuItems = (target: Menu['target']): MenuItem[] => {
    if (target === 'desktop') return desktopMenu(openApp)
    if (target === 'bar') return taskbarMenu(openApp)
    if (target === 'start') {
      return startButtonMenu({
        openApp,
        openSearch: () => setPanel('start'),
        showDesktop,
        onLock,
        onSignOut,
        onRestart,
        onShutdown,
      })
    }
    const { app } = target
    const pinned = sys.taskbarPinned.includes(app)
    const group = groupWindows(windows, app)
    return taskbarAppMenu(app, {
      pinned,
      windowCount: group.length,
      openApp,
      togglePin: () =>
        set({ taskbarPinned: pinned ? sys.taskbarPinned.filter((id) => id !== app) : [...sys.taskbarPinned, app] }),
      closeWindows: () => group.forEach((w) => dispatchWindows({ type: 'close', id: w.id })),
    })
  }

  const openMenu = (target: Menu['target'], anchor: MenuAnchor) => {
    setPanel(null)
    setCtx({ target, anchor })
  }

  const activateNotification = (n: SysNotification) => {
    // powiadomienie pokazuje okno, które już jest, zamiast otwierać kolejne
    if (n.app !== 'system') runWindowAction({ type: 'show', app: n.app, area: workArea() })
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
        // panele i pasek zadań obsługują prawy przycisk same
        if (e.isDefaultPrevented()) return
        e.preventDefault()
        openMenu('desktop', { from: 'cursor', x: e.clientX, y: e.clientY })
      }}
    >
      <Wallpaper />
      <DesktopIcons onOpen={openApp} onBackgroundMouseDown={focusDesktop} />

      <OsContext.Provider value={os}>
        <WindowLayer state={windows} dispatch={dispatchWindows} />
      </OsContext.Provider>

      {ctx && (
        <ContextMenu
          key={JSON.stringify(ctx)}
          items={menuItems(ctx.target)}
          anchor={ctx.anchor}
          onClose={() => setCtx(null)}
        />
      )}
      {panel === 'start' && <StartMenu onOpenApp={openApp} onLock={onLock} onSignOut={onSignOut} onRestart={onRestart} onShutdown={onShutdown} />}
      {panel === 'quick' && <QuickSettings onOpenSettings={() => openApp('settings')} initialPage={devUiRaw === 'wifi' ? 'wifi' : 'main'} />}
      {panel === 'calendar' && <NotificationCenter onActivate={activateNotification} />}
      {/* dymek nie przykrywa otwartego panelu; powiadomienie i tak trafia do centrum */}
      {panel === null && <Toast onActivate={activateNotification} />}

      <Taskbar
        panel={panel}
        onTogglePanel={togglePanel}
        onClosePanels={closeAll}
        onOpenApp={openApp}
        onAppClick={(app) => runWindowAction(taskbarClickAction(windows, app, workArea()))}
        onShowDesktop={showDesktop}
        onMenu={(target, x) => openMenu(target, { from: 'taskbar', x })}
        windows={windows}
        badges={{ messenger: unread }}
      />

      {snipping && <SnipOverlay messengerOnTop={windows.wins.some((w) => w.id === windows.active && w.app === 'messenger')} onClose={stopSnip} />}
    </div>
  )
}
