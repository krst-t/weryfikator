import type { MouseEvent as ReactMouseEvent } from 'react'
import { APPS, TASKBAR_PINNED, type AppId } from './apps'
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

export type Panel = 'start' | 'quick' | 'calendar' | 'hidden'

type Props = {
  panel: Panel | null
  onTogglePanel: (p: Panel) => void
  onClosePanels: () => void
  onOpenApp: (id: AppId) => void
  runningApps: AppId[]
}

/** Pasek zadań Windows 11: ikony wyśrodkowane, zasobnik i zegar po prawej. */
export function Taskbar({ panel, onTogglePanel, onClosePanels, onOpenApp, runningApps }: Props) {
  const now = useClock()
  const sys = useSystem()

  // klik w puste miejsce paska zamyka otwarte panele; klik w przycisk obsługuje sam przycisk
  const onBarMouseDown = (e: ReactMouseEvent) => {
    e.stopPropagation()
    if (!(e.target as Element).closest('button, .hidden-icons')) onClosePanels()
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
    <div className="taskbar acrylic" onMouseDown={onBarMouseDown} onContextMenu={(e) => e.preventDefault()}>
      <div className="tb-center">
        <button className={`tb-btn tb-start${panel === 'start' ? ' active' : ''}`} onClick={() => onTogglePanel('start')}>
          <WindowsLogo size={22} />
        </button>
        <button className="tb-search" onClick={() => onTogglePanel('start')}>
          <SearchGlyph size={16} />
          <span>Wyszukaj</span>
        </button>
        <button className="tb-btn tip tip-up" data-tip="Widok zadań">
          <TaskViewGlyph size={20} />
        </button>
        {TASKBAR_PINNED.map((id) => {
          const { Icon, name } = APPS[id]
          const running = runningApps.includes(id)
          return (
            <button key={id} className={`tb-btn tb-app tip tip-up${running ? ' running' : ''}`} data-tip={name} onClick={() => onOpenApp(id)}>
              <Icon size={24} />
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
        <div className="tb-show-desktop" />
      </div>
    </div>
  )
}
