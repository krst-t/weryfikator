import type { ComponentType } from 'react'
import {
  CalculatorIcon,
  EdgeIcon,
  FolderIcon,
  MailIcon,
  MessengerIcon,
  NotepadIcon,
  PhoneIcon,
  PhotosIcon,
  RecycleBinIcon,
  SettingsIcon,
  SnipIcon,
  TaskManagerIcon,
  ThisPcIcon,
} from './icons'

/**
 * Rejestr „aplikacji” systemu. Zawartość okien dochodzi w src/apps/:
 *  - edge       → Microsoft Edge z prawdziwymi stronami do weryfikacji (Google, Google Lens,
 *                 TinEye, Wayback Machine, WHOIS, Google Maps, GUS…)
 *  - messenger  → komunikator redakcji: zlecenia, przeciąganie dowodów, werdykt
 *  - mail       → Poczta: maile przesłane przez czytelników, z nagłówkami i załącznikami
 *  - phone      → Łącze z telefonem: SMS-y i czaty czytelników
 *  - calculator → Kalkulator: wynik działania też może być dowodem
 *  - explorer   → Eksplorator plików z Właściwościami pliku (karta „Szczegóły” = metadane)
 *  - snip       → Narzędzie Wycinanie: nie ma okna, przyciemnia ekran i dodaje wycinek do teczki sprawy
 * Pozostałe są tłem systemu.
 */
export type AppId =
  | 'edge'
  | 'messenger'
  | 'mail'
  | 'phone'
  | 'explorer'
  | 'thispc'
  | 'recycle'
  | 'settings'
  | 'notepad'
  | 'calculator'
  | 'photos'
  | 'taskmgr'
  | 'properties'
  | 'saveas'
  | 'snip'

export type AppDef = {
  id: AppId
  name: string
  Icon: ComponentType<{ size?: number }>
  /** element rozgrywki (true) czy tylko dekoracja systemu */
  gameplay: boolean
  /** rozmiar okna przy otwarciu (zmniejszany, gdy ekran jest mniejszy) */
  size: { w: number; h: number }
  /** ikona paska zadań, pod którą widać okno, jeśli inna niż własna */
  taskbarApp?: AppId
  /** najwyżej jedno okno naraz, jak Ustawienia i Menedżer zadań w Windows */
  single?: boolean
  /** okno dialogowe: tylko przycisk zamknięcia, bez zmiany rozmiaru i przyciągania */
  dialog?: boolean
}

export const APPS: Record<AppId, AppDef> = {
  edge: { id: 'edge', name: 'Microsoft Edge', Icon: EdgeIcon, gameplay: true, size: { w: 1200, h: 760 } },
  messenger: { id: 'messenger', name: 'Komunikator redakcji', Icon: MessengerIcon, gameplay: true, size: { w: 1160, h: 720 } },
  mail: { id: 'mail', name: 'Poczta', Icon: MailIcon, gameplay: true, size: { w: 1120, h: 700 }, single: true },
  phone: { id: 'phone', name: 'Łącze z telefonem', Icon: PhoneIcon, gameplay: true, size: { w: 900, h: 660 }, single: true },
  explorer: { id: 'explorer', name: 'Eksplorator plików', Icon: FolderIcon, gameplay: true, size: { w: 1000, h: 640 } },
  thispc: { id: 'thispc', name: 'Ten komputer', Icon: ThisPcIcon, gameplay: false, size: { w: 1000, h: 640 }, taskbarApp: 'explorer' },
  recycle: { id: 'recycle', name: 'Kosz', Icon: RecycleBinIcon, gameplay: false, size: { w: 1000, h: 640 }, taskbarApp: 'explorer' },
  settings: { id: 'settings', name: 'Ustawienia', Icon: SettingsIcon, gameplay: false, size: { w: 1040, h: 700 }, single: true },
  notepad: { id: 'notepad', name: 'Notatnik', Icon: NotepadIcon, gameplay: false, size: { w: 760, h: 540 } },
  calculator: { id: 'calculator', name: 'Kalkulator', Icon: CalculatorIcon, gameplay: true, size: { w: 340, h: 540 } },
  taskmgr: { id: 'taskmgr', name: 'Menedżer zadań', Icon: TaskManagerIcon, gameplay: false, size: { w: 900, h: 600 }, single: true },
  photos: { id: 'photos', name: 'Zdjęcia', Icon: PhotosIcon, gameplay: false, size: { w: 960, h: 660 } },
  properties: {
    id: 'properties',
    name: 'Właściwości',
    Icon: FolderIcon,
    gameplay: true,
    size: { w: 410, h: 540 },
    taskbarApp: 'explorer',
    dialog: true,
  },
  saveas: {
    id: 'saveas',
    name: 'Zapisywanie jako',
    Icon: FolderIcon,
    gameplay: true,
    size: { w: 720, h: 470 },
    taskbarApp: 'edge',
    dialog: true,
  },
  // bez okna: pulpit zamiast otwierać okno włącza tryb wycinania (src/os/snip)
  snip: { id: 'snip', name: 'Narzędzie Wycinanie', Icon: SnipIcon, gameplay: true, size: { w: 0, h: 0 } },
}

export const DESKTOP_ICONS: AppId[] = ['recycle', 'thispc', 'edge', 'messenger', 'mail', 'phone']
/** przypięte na początku; gracz może je odpiąć i przypiąć inne (stan: taskbarPinned) */
export const TASKBAR_PINNED: AppId[] = ['explorer', 'edge', 'messenger', 'mail', 'phone', 'snip']
export const START_PINNED: AppId[] = [
  'edge',
  'messenger',
  'mail',
  'phone',
  'explorer',
  'snip',
  'calculator',
  'settings',
  'photos',
  'notepad',
]
