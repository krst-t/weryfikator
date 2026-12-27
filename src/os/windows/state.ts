import type { Attachment } from '../../game/types'
import { APPS, type AppId } from '../apps'

export type Rect = { x: number; y: number; w: number; h: number }
export type Area = { w: number; h: number }

/** Miejsca, do których okno można przyciągnąć; ułamki obszaru roboczego. */
const ZONES = {
  max: { x: 0, y: 0, w: 1, h: 1 },
  left: { x: 0, y: 0, w: 1 / 2, h: 1 },
  right: { x: 1 / 2, y: 0, w: 1 / 2, h: 1 },
  left23: { x: 0, y: 0, w: 2 / 3, h: 1 },
  right13: { x: 2 / 3, y: 0, w: 1 / 3, h: 1 },
  tl: { x: 0, y: 0, w: 1 / 2, h: 1 / 2 },
  tr: { x: 1 / 2, y: 0, w: 1 / 2, h: 1 / 2 },
  bl: { x: 0, y: 1 / 2, w: 1 / 2, h: 1 / 2 },
  br: { x: 1 / 2, y: 1 / 2, w: 1 / 2, h: 1 / 2 },
} satisfies Record<string, Rect>

export type Zone = keyof typeof ZONES

export function zoneRect(zone: Zone, area: Area): Rect {
  const z = ZONES[zone]
  return { x: z.x * area.w, y: z.y * area.h, w: z.w * area.w, h: z.h * area.h }
}

/** W procentach, więc przyciągnięte okno samo dopasowuje się do zmiany rozmiaru ekranu. */
export function zoneStyle(zone: Zone) {
  const z = ZONES[zone]
  return { left: `${z.x * 100}%`, top: `${z.y * 100}%`, width: `${z.w * 100}%`, height: `${z.h * 100}%` }
}

/** kursor tak blisko krawędzi ekranu przyciąga okno */
const SNAP_EDGE = 6

/** Gdzie przyciągnie się okno puszczone w tym miejscu: góra = cały ekran, boki = połowy, rogi = ćwiartki. */
export function snapZoneAt(x: number, y: number, area: Area): Zone | null {
  const left = x <= SNAP_EDGE
  if (left || x >= area.w - 1 - SNAP_EDGE) {
    if (y < area.h / 5) return left ? 'tl' : 'tr'
    if (y > (area.h * 4) / 5) return left ? 'bl' : 'br'
    return left ? 'left' : 'right'
  }
  return y <= SNAP_EDGE ? 'max' : null
}

export type Win = {
  /** numer okna; ta sama aplikacja może mieć kilka okien */
  id: number
  app: AppId
  /** położenie i rozmiar okna po przywróceniu (zachowane także, gdy jest przyciągnięte) */
  rect: Rect
  /** miejsce, do którego okno jest przyciągnięte ('max' = zmaksymalizowane), albo null */
  snap: Zone | null
  minimized: boolean
  z: number
  /** dane, z którymi aplikację otwarto (np. adres dla Edge) */
  params?: WinParams
  /** tytuł ustawiony przez aplikację (np. nazwa folderu w Eksploratorze) */
  title?: string
}

export type WinParams = {
  /** adres strony (Edge) */
  url?: string
  /** ścieżka pliku, np. 'downloads/zalane_centrum.jpg' (Zdjęcia, Notatnik, Właściwości) */
  path?: string
  /** obraz do zapisania (okno „Zapisz jako”, otwierane z menu obrazu w Edge) */
  image?: Attachment
  /** wiadomość (Poczta) albo rozmowa (Łącze z telefonem) do pokazania */
  item?: string
}

export type WindowsState = {
  /** w kolejności otwierania; o tym, co jest na wierzchu, decyduje `z` */
  wins: Win[]
  active: number | null
  nextZ: number
  /** ile okien otwarto od startu systemu (kolejne otwierają się z przesunięciem) */
  opened: number
  /** okna schowane przyciskiem „Pokaż pulpit”, do przywrócenia drugim kliknięciem */
  peeked: number[]
}

export type WindowsAction =
  /** nowe okno (aplikacje `single` pokazują to, które już mają) */
  | { type: 'open'; app: AppId; area: Area; params?: WinParams }
  /** pokazuje otwarte okno aplikacji, a gdy żadnego nie ma, otwiera je */
  | { type: 'show'; app: AppId; area: Area }
  | { type: 'focus' | 'minimize' | 'toggleMaximize' | 'close'; id: number }
  | { type: 'place'; id: number; rect: Rect }
  | { type: 'title'; id: number; title: string }
  | { type: 'snap'; id: number; zone: Zone }
  | { type: 'fit'; area: Area }
  | { type: 'blur' | 'showDesktop' | 'reset' }

export const TASKBAR_HEIGHT = 48
export const TITLEBAR_HEIGHT = 32
export const MIN_SIZE: Area = { w: 320, h: 200 }
/** tyle paska tytułu musi zostać na ekranie, żeby okno dało się złapać */
const GRAB_WIDTH = 100
const CASCADE_STEP = 28

export const NO_WINDOWS: WindowsState = { wins: [], active: null, nextZ: 1, opened: 0, peeked: [] }

/** Obszar roboczy: ekran bez paska zadań. */
export const workArea = (): Area => ({ w: window.innerWidth, h: window.innerHeight - TASKBAR_HEIGHT })

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max))

/** Nie pozwala wynieść paska tytułu poza ekran. */
export const keepReachable = (r: Rect, area: Area): Rect => ({
  ...r,
  x: clamp(r.x, GRAB_WIDTH - r.w, area.w - GRAB_WIDTH),
  y: clamp(r.y, 0, Math.max(0, area.h - TITLEBAR_HEIGHT)),
})

/** Krawędzie, za które ciągnie użytkownik, np. 'n', 'se'. */
export type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

export function resizeRect(r: Rect, dir: ResizeDir, dx: number, dy: number): Rect {
  let { x, y, w, h } = r
  if (dir.includes('e')) w = Math.max(MIN_SIZE.w, r.w + dx)
  if (dir.includes('s')) h = Math.max(MIN_SIZE.h, r.h + dy)
  if (dir.includes('w')) {
    w = Math.max(MIN_SIZE.w, r.w - dx)
    x = r.x + r.w - w
  }
  if (dir.includes('n')) {
    // górna krawędź nie może wyjść ponad ekran
    h = Math.max(MIN_SIZE.h, r.h - Math.max(dy, -r.y))
    y = r.y + r.h - h
  }
  return { x, y, w, h }
}

function initialRect(app: AppId, area: Area, opened: number): Rect {
  const size = APPS[app].size
  const w = Math.min(size.w, area.w)
  const h = Math.min(size.h, area.h)
  const shift = (opened % 6) * CASCADE_STEP
  return {
    x: clamp(Math.round((area.w - w) / 2) - 2 * CASCADE_STEP + shift, 0, area.w - w),
    y: clamp(Math.round((area.h - h) / 2) - 2 * CASCADE_STEP + shift, 0, area.h - h),
    w,
    h,
  }
}

const topVisible = (wins: Win[]): number | null =>
  wins.reduce<Win | null>((top, w) => (!w.minimized && (!top || w.z > top.z) ? w : top), null)?.id ?? null

const patch = (wins: Win[], id: number, p: Partial<Win>) => wins.map((w) => (w.id === id ? { ...w, ...p } : w))

/** Wyciąga okno na wierzch i przywraca je, jeśli było zminimalizowane. */
function focus(s: WindowsState, id: number): WindowsState {
  const win = s.wins.find((w) => w.id === id)
  if (!win || (s.active === id && !win.minimized)) return s
  return {
    ...s,
    wins: patch(s.wins, id, { minimized: false, z: s.nextZ }),
    nextZ: s.nextZ + 1,
    active: id,
    peeked: [],
  }
}

/** Okno aplikacji leżące najwyżej, także zminimalizowane. */
const topOf = (s: WindowsState, app: AppId): Win | undefined =>
  s.wins.filter((w) => w.app === app).sort((a, b) => b.z - a.z)[0]

/** Czy `open` i `show` utworzą nowe okno (`show` tylko, gdy aplikacja nie ma żadnego). */
export const createsWindow = (s: WindowsState, a: WindowsAction): boolean =>
  (a.type === 'open' && (!APPS[a.app].single || !topOf(s, a.app))) || (a.type === 'show' && !topOf(s, a.app))

export function windowsReducer(s: WindowsState, a: WindowsAction): WindowsState {
  switch (a.type) {
    case 'open':
    case 'show': {
      if (!createsWindow(s, a)) {
        const { id } = topOf(s, a.app)!
        // ponowne otwarcie jedynego okna z nowymi danymi (np. inna wiadomość) przekazuje je temu oknu
        return focus(a.type === 'open' && a.params ? { ...s, wins: patch(s.wins, id, { params: a.params }) } : s, id)
      }
      const id = s.opened + 1
      const rect = initialRect(a.app, a.area, s.opened)
      return {
        wins: [
          ...s.wins,
          { id, app: a.app, rect, snap: null, minimized: false, z: s.nextZ, params: a.type === 'open' ? a.params : undefined },
        ],
        active: id,
        nextZ: s.nextZ + 1,
        opened: s.opened + 1,
        peeked: [],
      }
    }
    case 'focus':
      return focus(s, a.id)
    case 'blur':
      return s.active === null ? s : { ...s, active: null }
    case 'minimize': {
      const wins = patch(s.wins, a.id, { minimized: true })
      return { ...s, wins, active: topVisible(wins) }
    }
    case 'toggleMaximize':
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, snap: w.snap === 'max' ? null : 'max' } : w)) }
    case 'title':
      return { ...s, wins: patch(s.wins, a.id, { title: a.title }) }
    case 'place':
      return { ...s, wins: patch(s.wins, a.id, { rect: a.rect, snap: null }) }
    case 'snap':
      return focus({ ...s, wins: patch(s.wins, a.id, { snap: a.zone }) }, a.id)
    case 'close': {
      const wins = s.wins.filter((w) => w.id !== a.id)
      return { ...s, wins, active: topVisible(wins), peeked: s.peeked.filter((id) => id !== a.id) }
    }
    case 'showDesktop': {
      const visible = s.wins.filter((w) => !w.minimized).map((w) => w.id)
      if (visible.length > 0) {
        return { ...s, wins: s.wins.map((w) => ({ ...w, minimized: true })), active: null, peeked: visible }
      }
      const wins = s.wins.map((w) => (s.peeked.includes(w.id) ? { ...w, minimized: false } : w))
      return { ...s, wins, active: topVisible(wins), peeked: [] }
    }
    case 'fit':
      return {
        ...s,
        wins: s.wins.map((w) => ({
          ...w,
          rect: keepReachable(
            {
              ...w.rect,
              w: Math.max(MIN_SIZE.w, Math.min(w.rect.w, a.area.w)),
              h: Math.max(MIN_SIZE.h, Math.min(w.rect.h, a.area.h)),
            },
            a.area,
          ),
        })),
      }
    case 'reset':
      return NO_WINDOWS
  }
}

/** Ikona paska zadań, pod którą widać okno (np. Kosz i Ten komputer to okna Eksploratora). */
export const taskbarApp = (app: AppId): AppId => APPS[app].taskbarApp ?? app

/** Okna widoczne pod daną ikoną paska zadań. */
export const groupWindows = (s: WindowsState, app: AppId) => s.wins.filter((w) => taskbarApp(w.app) === app)

/** Klik w ikonę na pasku zadań: otwiera, pokazuje, minimalizuje albo przełącza między oknami grupy. */
export function taskbarClickAction(s: WindowsState, app: AppId, area: Area): WindowsAction {
  const group = groupWindows(s, app).sort((a, b) => b.z - a.z)
  if (group.length === 0) return { type: 'open', app, area }
  if (!group.some((w) => w.id === s.active)) return { type: 'focus', id: group[0].id }
  if (group.length === 1) return { type: 'minimize', id: group[0].id }
  return { type: 'focus', id: group[group.length - 1].id }
}
