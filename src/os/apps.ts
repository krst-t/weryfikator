import type { ComponentType } from 'react'
import {
  CalculatorIcon,
  EdgeIcon,
  FolderIcon,
  MessengerIcon,
  NotepadIcon,
  PhotosIcon,
  RecycleBinIcon,
  SettingsIcon,
  ThisPcIcon,
} from './icons'

/**
 * Rejestr „aplikacji” systemu. Na razie żadna nie ma okna. Okna dojdą w src/apps/:
 *  - edge       → Microsoft Edge z prawdziwymi stronami do weryfikacji (Google, Google Lens,
 *                 TinEye, Wayback Machine, WHOIS, Google Maps, GUS…)
 *  - messenger  → komunikator redakcji: zlecenia, przeciąganie dowodów, werdykt
 *  - explorer   → Eksplorator plików z Właściwościami pliku (karta „Szczegóły” = metadane)
 * Pozostałe są tłem systemu i mogą zostać nieaktywne.
 */
export type AppId =
  | 'edge'
  | 'messenger'
  | 'explorer'
  | 'thispc'
  | 'recycle'
  | 'settings'
  | 'notepad'
  | 'calculator'
  | 'photos'

export type AppDef = {
  id: AppId
  name: string
  Icon: ComponentType<{ size?: number }>
  /** element rozgrywki (true) czy tylko dekoracja systemu */
  gameplay: boolean
}

export const APPS: Record<AppId, AppDef> = {
  edge: { id: 'edge', name: 'Microsoft Edge', Icon: EdgeIcon, gameplay: true },
  messenger: { id: 'messenger', name: 'Komunikator redakcji', Icon: MessengerIcon, gameplay: true },
  explorer: { id: 'explorer', name: 'Eksplorator plików', Icon: FolderIcon, gameplay: true },
  thispc: { id: 'thispc', name: 'Ten komputer', Icon: ThisPcIcon, gameplay: false },
  recycle: { id: 'recycle', name: 'Kosz', Icon: RecycleBinIcon, gameplay: false },
  settings: { id: 'settings', name: 'Ustawienia', Icon: SettingsIcon, gameplay: false },
  notepad: { id: 'notepad', name: 'Notatnik', Icon: NotepadIcon, gameplay: false },
  calculator: { id: 'calculator', name: 'Kalkulator', Icon: CalculatorIcon, gameplay: false },
  photos: { id: 'photos', name: 'Zdjęcia', Icon: PhotosIcon, gameplay: false },
}

export const DESKTOP_ICONS: AppId[] = ['recycle', 'thispc', 'edge', 'messenger']
export const TASKBAR_PINNED: AppId[] = ['explorer', 'edge', 'messenger']
export const START_PINNED: AppId[] = [
  'edge',
  'messenger',
  'explorer',
  'settings',
  'photos',
  'notepad',
  'calculator',
]
