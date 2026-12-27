import { APPS, type AppId } from './apps'
import type { MenuItem } from './ContextMenu'
import {
  BrushGlyph,
  CloseGlyph,
  DisplayGlyph,
  GearGlyph,
  MoreOptionsGlyph,
  NewGlyph,
  PinGlyph,
  RefreshGlyph,
  SortGlyph,
  TaskManagerIcon,
  TerminalGlyph,
  UnpinGlyph,
  ViewGlyph,
} from './icons'

/** Pulpit: prawy przycisk na tle. */
export const desktopMenu = (openApp: (id: AppId) => void): MenuItem[] => [
  { label: 'Widok', Icon: ViewGlyph, sub: [] },
  { label: 'Sortuj według', Icon: SortGlyph, sub: [] },
  { label: 'Odśwież', Icon: RefreshGlyph },
  { sep: true },
  { label: 'Nowy', Icon: NewGlyph, sub: [] },
  { sep: true },
  { label: 'Ustawienia ekranu', Icon: DisplayGlyph, onClick: () => openApp('settings') },
  { label: 'Personalizuj', Icon: BrushGlyph, onClick: () => openApp('settings') },
  { sep: true },
  { label: 'Otwórz w terminalu', Icon: TerminalGlyph },
  { sep: true },
  { label: 'Pokaż więcej opcji', Icon: MoreOptionsGlyph, shortcut: 'Shift+F10' },
]

type OpenApp = (id: AppId) => void

/** Pasek zadań: prawy przycisk w pustym miejscu. */
export const taskbarMenu = (openApp: OpenApp): MenuItem[] => [
  { label: 'Menedżer zadań', Icon: TaskManagerIcon, onClick: () => openApp('taskmgr') },
  { label: 'Ustawienia paska zadań', Icon: GearGlyph, onClick: () => openApp('settings') },
]

/** Ikona aplikacji na pasku zadań. */
export function taskbarAppMenu(
  app: AppId,
  o: { pinned: boolean; windowCount: number; openApp: OpenApp; togglePin: () => void; closeWindows: () => void },
): MenuItem[] {
  const { name, Icon } = APPS[app]
  const items: MenuItem[] = [
    { label: name, Icon, onClick: () => o.openApp(app) },
    o.pinned
      ? { label: 'Odepnij od paska zadań', Icon: UnpinGlyph, onClick: o.togglePin }
      : { label: 'Przypnij do paska zadań', Icon: PinGlyph, onClick: o.togglePin },
  ]
  if (o.windowCount > 0) {
    items.push({
      label: o.windowCount > 1 ? 'Zamknij wszystkie okna' : 'Zamknij okno',
      Icon: CloseGlyph,
      onClick: o.closeWindows,
    })
  }
  return items
}

/** Przycisk Start (menu Win+X). */
export function startButtonMenu(o: {
  openApp: OpenApp
  openSearch: () => void
  showDesktop: () => void
  onLock: () => void
  onSignOut: () => void
  onRestart: () => void
  onShutdown: () => void
}): MenuItem[] {
  const settings = () => o.openApp('settings')
  return [
    { label: 'Zainstalowane aplikacje', onClick: settings },
    { label: 'Centrum mobilności' },
    { label: 'Opcje zasilania', onClick: settings },
    { label: 'Podgląd zdarzeń' },
    { label: 'System', onClick: settings },
    { label: 'Menedżer urządzeń' },
    { label: 'Połączenia sieciowe', onClick: settings },
    { label: 'Zarządzanie dyskami' },
    { label: 'Zarządzanie komputerem' },
    { label: 'Terminal' },
    { label: 'Terminal (administrator)' },
    { sep: true },
    { label: 'Menedżer zadań', onClick: () => o.openApp('taskmgr') },
    { label: 'Ustawienia', onClick: settings },
    { label: 'Eksplorator plików', onClick: () => o.openApp('explorer') },
    { label: 'Wyszukaj', onClick: o.openSearch },
    { label: 'Uruchom' },
    { sep: true },
    {
      label: 'Zamknij lub wyloguj się',
      sub: [
        { label: 'Wyloguj się', onClick: o.onSignOut },
        { label: 'Uśpij', onClick: o.onLock },
        { label: 'Zamknij', onClick: o.onShutdown },
        { label: 'Uruchom ponownie', onClick: o.onRestart },
      ],
    },
    { label: 'Pulpit', onClick: o.showDesktop },
  ]
}
