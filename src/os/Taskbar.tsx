import type { MouseEvent as ReactMouseEvent } from 'react'
import { APPS, type AppId } from './apps'
import {
  AirplaneGlyph,
  BatteryGlyph,
  BellGlyph,
  BellOffGlyph,
  ChevronDownGlyph,
  ChevronUpGlyph,
  NoInternetGlyph,
  SearchGlyph,
  TaskViewGlyph,
  VolumeGlyph,
  WifiGlyph,
  WindowsLogo,
} from './icons'
import { NETWORKS, useSystem, volumeLevel } from './system/state'
import { HiddenIcons } from './tray/HiddenIcons'
import { fmtShortDate, fmtTime, useClock } from './useClock'
import { taskbarApp, type WindowsState } from './windows/state'

export type Panel = 'start' | 'quick' | 'calendar' | 'hidden'

/** Co na pasku kliknięto prawym przyciskiem: puste miejsce, przycisk Start albo ikonę aplikacji. */
export type TaskbarMenuTarget = 'bar' | 'start' | { app: AppId }

type Props = {
  panel: Panel | null
  onTogglePanel: (p: Panel) => void
  onClosePanels: () => void
  onOpenApp: (id: AppId) => void
  /** klik w ikonę aplikacji: otwórz, pokaż albo zminimalizuj */
  onAppClick: (id: AppId) => void
  onShowDesktop: () => void
  /** prawy przycisk; `x` to środek, nad którym ma się pojawić menu */
  onMenu: (target: TaskbarMenuTarget, x: number) => void
  windows: WindowsState
  /** liczby nieprzeczytanych na ikonach aplikacji */
  badges?: Partial<Record<AppId, number>>
}

/** Pasek zadań Windows 11: ikony wyśrodkowane, zasobnik i zegar po prawej. */
export function Taskbar({ panel, onTogglePanel, onClosePanels, onOpenApp, onAppClick, onShowDesktop, onMenu, windows, badges = {} }: Props) {
  const now = useClock()
  const sys = useSystem()
  const running = new Set(windows.wins.map((w) => taskbarApp(w.app)))
  const activeWin = windows.wins.find((w) => w.id === windows.active)
  const activeApp = activeWin && taskbarApp(activeWin.app)
  // przypięte, a za nimi pozostałe uruchomione
  const taskbarApps = [...new Set([...sys.taskbarPinned, ...running])]

  // klik w puste miejsce paska zamyka otwarte panele; klik w przycisk obsługuje sam przycisk
  const onBarMouseDown = (e: ReactMouseEvent) => {
    e.stopPropagation()
    if (!(e.target as Element).closest('button, .hidden-icons')) onClosePanels()
  }

  const buttonMenu = (e: ReactMouseEvent, target: TaskbarMenuTarget) => {
    e.preventDefault()
    e.stopPropagation()
    const r = e.currentTarget.getBoundingClientRect()
    onMenu(target, r.left + r.width / 2)
  }

  const signal = NETWORKS.find((n) => n.ssid === sys.network)?.signal ?? 4
  const netTip = sys.airplane
    ? 'Tryb samolotowy jest włączony'
    : sys.online
      ? `${sys.network}\nDostęp do Internetu`
      : 'Brak dostępu do Internetu'
  const netIcon = sys.airplane ? (
    <AirplaneGlyph size={16} />
  ) : sys.online ? (
    <WifiGlyph size={16} level={signal} />
  ) : (
    <NoInternetGlyph size={16} />
  )

  return (
    <div
      className="taskbar acrylic"
      onMouseDown={onBarMouseDown}
      onContextMenu={(e) => {
        e.preventDefault()
        // zasobnik i zegar nie mają własnego menu
        if (!(e.target as Element).closest('.tb-tray')) onMenu('bar', e.clientX)
      }}
    >
      <div className="tb-center">
        <button
          className={`tb-btn tb-start${panel === 'start' ? ' active' : ''}`}
          onClick={() => onTogglePanel('start')}
          onContextMenu={(e) => buttonMenu(e, 'start')}
        >
          <WindowsLogo size={22} />
        </button>
        <button className="tb-search" onClick={() => onTogglePanel('start')}>
          <SearchGlyph size={16} />
          <span>Wyszukaj</span>
        </button>
        <button className="tb-btn tip tip-up" data-tip="Widok zadań" onClick={onClosePanels}>
          <TaskViewGlyph size={20} />
        </button>
        {taskbarApps.map((id) => {
          const { Icon, name } = APPS[id]
          const state = `${running.has(id) ? ' running' : ''}${activeApp === id ? ' active' : ''}`
          return (
            <button
              key={id}
              className={`tb-btn tb-app tip tip-up${state}`}
              data-tip={name}
              // Shift+klik i środkowy przycisk otwierają nowe okno, jak w Windows
              onClick={(e) => (e.shiftKey ? onOpenApp(id) : onAppClick(id))}
              onMouseDown={(e) => e.button === 1 && e.preventDefault()}
              onAuxClick={(e) => e.button === 1 && onOpenApp(id)}
              onContextMenu={(e) => buttonMenu(e, { app: id })}
            >
              <Icon size={24} />
              {!!badges[id] && <span className="tb-badge tb-app-badge">{badges[id]}</span>}
              <span className="tb-indicator" />
            </button>
          )
        })}
      </div>

      <div className="tb-tray">
        <div className="tb-anchor">
          <button
            className={`tb-tray-btn tip tip-up${panel === 'hidden' ? ' active' : ''}`}
            data-tip="Pokaż ukryte ikony"
            onClick={() => onTogglePanel('hidden')}
          >
            {panel === 'hidden' ? <ChevronDownGlyph size={14} /> : <ChevronUpGlyph size={14} />}
          </button>
          {panel === 'hidden' && (
            <HiddenIcons onOpenSettings={() => onOpenApp('settings')} onOpenQuick={() => onTogglePanel('quick')} />
          )}
        </div>

        <button
          className={`tb-tray-btn tb-quick${panel === 'quick' ? ' active' : ''}`}
          onClick={() => onTogglePanel('quick')}
          onWheel={(e) => sys.set({ volume: Math.min(100, Math.max(0, sys.volume + (e.deltaY < 0 ? 2 : -2))) })}
        >
          <span className="tip tip-up" data-tip={netTip}>
            {netIcon}
          </span>
          <span className="tip tip-up" data-tip={`Głośniki (Realtek(R) Audio): ${sys.volume}%`}>
            <VolumeGlyph size={16} level={volumeLevel(sys.volume)} />
          </span>
          <span className="tip tip-up" data-tip={`Bateria: pozostało ${sys.battery}%${sys.batterySaver ? '\nOszczędzanie baterii jest włączone' : ''}`}>
            <BatteryGlyph size={18} percent={sys.battery} saver={sys.batterySaver} />
          </span>
        </button>

        <button
          className={`tb-tray-btn tb-clock tip tip-up tip-end${panel === 'calendar' ? ' active' : ''}`}
          data-tip={now.toLocaleDateString('pl-PL', { dateStyle: 'full' })}
          onClick={() => onTogglePanel('calendar')}
        >
          <span>{fmtTime(now)}</span>
          <span>{fmtShortDate(now)}</span>
        </button>

        <button
          className={`tb-tray-btn tb-bell tip tip-up tip-end${panel === 'calendar' ? ' active' : ''}`}
          data-tip={
            sys.dnd ? 'Nie przeszkadzać jest włączone' : sys.unread ? `Nowe powiadomienia: ${sys.unread}` : 'Brak nowych powiadomień'
          }
          onClick={() => onTogglePanel('calendar')}
        >
          {sys.dnd ? <BellOffGlyph size={16} /> : <BellGlyph size={16} />}
          {sys.unread > 0 && !sys.dnd && <span className="tb-badge">{sys.unread}</span>}
        </button>
        <button className="tb-show-desktop" title="Pokaż pulpit" aria-label="Pokaż pulpit" onClick={onShowDesktop} />
      </div>
    </div>
  )
}
