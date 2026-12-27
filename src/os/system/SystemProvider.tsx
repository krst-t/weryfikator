import { gameNow } from '../../game/clock'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { TASKBAR_PINNED } from '../apps'
import { SystemContext, type SystemApi, type SystemState, type SysNotification } from './state'

const INITIAL: SystemState = {
  wifi: true,
  network: 'Redakcja_5G',
  lastNetwork: 'Redakcja_5G',
  bluetooth: true,
  airplane: false,
  batterySaver: false,
  nightLight: false,
  volume: 60,
  brightness: 100,
  battery: 87,
  dnd: false,
  focusUntil: null,
  notifications: [],
  unread: 0,
  toast: null,
  taskbarPinned: TASKBAR_PINNED,
}

/**
 * Stan symulowanego systemu: sieć, dźwięk, jasność, bateria i powiadomienia.
 * Obejmuje całą aplikację, więc ustawienia (np. jasność) działają też na ekranie blokady.
 */
export function SystemProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<SystemState>(INITIAL)
  const nextId = useRef(1)

  // koniec sesji Fokus wyłącza „Nie przeszkadzać”
  useEffect(() => {
    if (!s.focusUntil) return
    const t = setTimeout(() => setS((p) => ({ ...p, focusUntil: null, dnd: false })), s.focusUntil - gameNow())
    return () => clearTimeout(t)
  }, [s.focusUntil])

  // bateria powoli się rozładowuje (1% co 4 minuty, w trybie oszczędzania co 6), ale nie spada poniżej 20%
  useEffect(() => {
    const t = setInterval(
      () => setS((p) => (p.battery > 20 ? { ...p, battery: p.battery - 1 } : p)),
      s.batterySaver ? 360_000 : 240_000,
    )
    return () => clearInterval(t)
  }, [s.batterySaver])

  // akcje są stałe (nie zmieniają się przy każdej zmianie stanu), więc nie restartują timerów u odbiorców
  const actions = useMemo<Omit<SystemApi, keyof SystemState | 'online'>>(
    () => ({
      set: (patch) => setS((p) => ({ ...p, ...patch })),
      toggleWifi: () =>
        setS((p) =>
          p.wifi
            ? { ...p, wifi: false, network: null }
            : { ...p, wifi: true, network: p.lastNetwork },
        ),
      toggleAirplane: () =>
        setS((p) =>
          p.airplane
            ? { ...p, airplane: false, wifi: true, bluetooth: true, network: p.lastNetwork }
            : { ...p, airplane: true, wifi: false, bluetooth: false, network: null },
        ),
      connect: (ssid) => setS((p) => ({ ...p, wifi: true, airplane: false, network: ssid, lastNetwork: ssid })),
      disconnect: () => setS((p) => ({ ...p, network: null, lastNetwork: null })),
      notify: (n) =>
        setS((p) => {
          const full: SysNotification = { ...n, id: nextId.current++, time: new Date(gameNow()) }
          return {
            ...p,
            notifications: [full, ...p.notifications],
            unread: p.unread + 1,
            toast: p.dnd ? p.toast : full,
          }
        }),
      dismiss: (id) =>
        setS((p) => ({
          ...p,
          notifications: p.notifications.filter((n) => n.id !== id),
          toast: p.toast?.id === id ? null : p.toast,
        })),
      clearAll: () => setS((p) => ({ ...p, notifications: [], unread: 0, toast: null })),
      markAllRead: () => setS((p) => (p.unread ? { ...p, unread: 0 } : p)),
      hideToast: () => setS((p) => ({ ...p, toast: null })),
    }),
    [],
  )

  const api = useMemo<SystemApi>(
    () => ({ ...s, ...actions, online: s.wifi && !s.airplane && s.network !== null }),
    [s, actions],
  )

  return (
    <SystemContext.Provider value={api}>
      {children}
      {/* jasność ekranu i nocne światło działają jak prawdziwe: przyciemniają/ocieplają cały obraz */}
      <div className="screen-filter" style={{ background: '#000', opacity: ((100 - s.brightness) / 100) * 0.75 }} />
      <div
        className="screen-filter"
        style={{ background: '#ff9a3c', mixBlendMode: 'multiply', opacity: s.nightLight ? 0.28 : 0 }}
      />
    </SystemContext.Provider>
  )
}
