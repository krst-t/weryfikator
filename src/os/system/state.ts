import { createContext, useContext } from 'react'
import type { AppId } from '../apps'

/** Sieci Wi-Fi widoczne w zasięgu. Tylko sieć redakcji jest zapamiętana (zna hasło). */
export type WifiNetwork = { ssid: string; secured: boolean; signal: 1 | 2 | 3 | 4; known: boolean }

export const NETWORKS: WifiNetwork[] = [
  { ssid: 'Redakcja_5G', secured: true, signal: 4, known: true },
  { ssid: 'Sprawdzam_Goscie', secured: true, signal: 3, known: false },
  { ssid: 'Darmowe_WiFi', secured: false, signal: 3, known: false },
  { ssid: 'FunBox2-7A1C', secured: true, signal: 2, known: false },
  { ssid: 'TP-Link_3F02', secured: true, signal: 1, known: false },
]

export type SysNotification = {
  id: number
  app: AppId | 'system'
  appName: string
  title: string
  body: string
  time: Date
  /** jak długo dymek zostaje na ekranie (ms); domyślnie 7 s */
  duration?: number
}

export type SystemState = {
  wifi: boolean
  /** SSID sieci, z którą jesteśmy połączeni (null = brak połączenia) */
  network: string | null
  /** ostatnia sieć, do której system połączy się sam po włączeniu Wi-Fi */
  lastNetwork: string | null
  bluetooth: boolean
  airplane: boolean
  batterySaver: boolean
  nightLight: boolean
  /** 0–100 */
  volume: number
  /** 0–100 */
  brightness: number
  /** 0–100 */
  battery: number
  /** Nie przeszkadzać: powiadomienia trafiają tylko do centrum, bez wyskakujących okienek */
  dnd: boolean
  /** koniec sesji Fokus (timestamp) */
  focusUntil: number | null
  notifications: SysNotification[]
  unread: number
  toast: SysNotification | null
  /** aplikacje przypięte do paska zadań */
  taskbarPinned: AppId[]
}

export type SystemApi = SystemState & {
  /** czy jest dostęp do internetu (przyda się w Edge) */
  online: boolean
  set: (patch: Partial<SystemState>) => void
  toggleWifi: () => void
  toggleAirplane: () => void
  connect: (ssid: string) => void
  disconnect: () => void
  notify: (n: Omit<SysNotification, 'id' | 'time'>) => void
  dismiss: (id: number) => void
  clearAll: () => void
  markAllRead: () => void
  hideToast: () => void
}

export const SystemContext = createContext<SystemApi | null>(null)

export function useSystem(): SystemApi {
  const ctx = useContext(SystemContext)
  if (!ctx) throw new Error('useSystem musi być użyte wewnątrz <SystemProvider>')
  return ctx
}

/** Poziom ikony głośnika (0–3) dla danej głośności. */
export const volumeLevel = (v: number) => (v === 0 ? 0 : v < 34 ? 1 : v < 67 ? 2 : 3)
