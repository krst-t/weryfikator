import { useCallback, useEffect, useRef, useState, type Dispatch, type PointerEvent as ReactPointerEvent } from 'react'
import { AppContent } from '../../apps/AppContent'
import { APPS } from '../apps'
import { CloseGlyph, MinimizeGlyph } from '../icons'
import { SnapButton } from './SnapButton'
import {
  keepReachable,
  resizeRect,
  snapZoneAt,
  workArea,
  zoneRect,
  zoneStyle,
  type Rect,
  type ResizeDir,
  type Win,
  type WindowsAction,
  type Zone,
} from './state'

const RESIZE_DIRS: ResizeDir[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']
/** mniejszy ruch to jeszcze klik, nie przeciąganie */
const DRAG_THRESHOLD = 4

/** Okno w trakcie przeciągania i miejsce, do którego się przyciągnie po puszczeniu. */
type Live = { rect: Rect; zone: Zone | null }

type Props = {
  win: Win
  active: boolean
  dispatch: Dispatch<WindowsAction>
}

/** Ramka okna Windows 11: pasek tytułu z przyciskami, przesuwanie, przyciąganie i zmiana rozmiaru. */
export function WindowFrame({ win, active, dispatch }: Props) {
  const { id, app } = win
  const { Icon, name, dialog } = APPS[app]
  const title = win.title ?? name
  const setTitle = useCallback((t: string) => dispatch({ type: 'title', id, title: t }), [dispatch, id])
  const close = useCallback(() => dispatch({ type: 'close', id }), [dispatch, id])
  const ref = useRef<HTMLElement>(null)
  // położenie w trakcie przeciągania; do stanu pulpitu trafia dopiero po puszczeniu przycisku
  const [live, setLive] = useState<Live | null>(null)
  const snap = live ? null : win.snap
  const maximized = snap === 'max'
  const rect = live?.rect ?? win.rect

  // aktywne okno przejmuje klawiaturę
  useEffect(() => {
    const el = ref.current
    if (active && el && !el.contains(document.activeElement)) el.focus({ preventScroll: true })
  }, [active])

  const track = (e: ReactPointerEvent<HTMLElement>, next: (dx: number, dy: number, x: number, y: number) => Live) => {
    const el: HTMLElement = e.currentTarget
    const { pointerId, clientX, clientY } = e
    const listeners = new AbortController()
    const { signal } = listeners
    let last: Live | null = null
    el.setPointerCapture(pointerId)

    el.addEventListener(
      'pointermove',
      (ev) => {
        if (ev.pointerId !== pointerId) return
        const dx = ev.clientX - clientX
        const dy = ev.clientY - clientY
        if (!last && Math.hypot(dx, dy) < DRAG_THRESHOLD) return
        last = next(dx, dy, ev.clientX, ev.clientY)
        setLive(last)
      },
      { signal },
    )
    // przychodzi po puszczeniu przycisku, a także gdy przeglądarka przerwie gest
    el.addEventListener(
      'lostpointercapture',
      (ev) => {
        if (ev.pointerId !== pointerId) return
        listeners.abort()
        if (last?.zone) dispatch({ type: 'snap', id, zone: last.zone })
        else if (last) dispatch({ type: 'place', id, rect: last.rect })
        setLive(null)
      },
      { signal },
    )
  }

  const startMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0 || (e.target as Element).closest('.win-controls')) return
    const area = workArea()
    let base = win.rect
    if (win.snap) {
      // przyciągnięte okno „odkleja się” i trafia pod kursor w tym samym miejscu paska tytułu
      const z = zoneRect(win.snap, area)
      base = { ...win.rect, x: e.clientX - win.rect.w * ((e.clientX - z.x) / z.w), y: z.y }
    }
    track(e, (dx, dy, x, y) => ({
      rect: keepReachable({ ...base, x: base.x + dx, y: base.y + dy }, area),
      zone: dialog ? null : snapZoneAt(x, y, area),
    }))
  }

  const startResize = (e: ReactPointerEvent<HTMLElement>, dir: ResizeDir) => {
    if (e.button !== 0) return
    const base = win.snap ? zoneRect(win.snap, workArea()) : win.rect
    track(e, (dx, dy) => ({ rect: resizeRect(base, dir, dx, dy), zone: null }))
  }

  return (
    <>
      {live?.zone && (
        <div className="snap-preview" style={{ zIndex: win.z, ...zoneStyle(live.zone) }}>
          <div />
        </div>
      )}
      <section
        ref={ref}
        className={`window${active ? ' active' : ''}${snap ? ' snapped' : ''}${win.minimized ? ' minimized' : ''}`}
        style={snap ? { zIndex: win.z, ...zoneStyle(snap) } : { zIndex: win.z, left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
        aria-label={title}
        tabIndex={-1}
        onPointerDown={() => dispatch({ type: 'focus', id })}
        onContextMenu={(e) => {
          // okno nie pokazuje menu kontekstowego pulpitu
          e.preventDefault()
          e.stopPropagation()
        }}
      >
        <header
          className="win-titlebar"
          onPointerDown={startMove}
          onDoubleClick={(e) => {
            if (!dialog && !(e.target as Element).closest('.win-controls')) dispatch({ type: 'toggleMaximize', id })
          }}
        >
          <Icon size={16} />
          <span className="win-title">{title}</span>
          <div className="win-controls">
            {!dialog && (
              <>
                <button className="win-ctl" title="Minimalizuj" aria-label="Minimalizuj" onClick={() => dispatch({ type: 'minimize', id })}>
                  <MinimizeGlyph size={12} />
                </button>
                <SnapButton
                  maximized={maximized}
                  onToggle={() => dispatch({ type: 'toggleMaximize', id })}
                  onSnap={(zone) => dispatch({ type: 'snap', id, zone })}
                />
              </>
            )}
            <button className="win-ctl win-close" title="Zamknij" aria-label="Zamknij" onClick={() => dispatch({ type: 'close', id })}>
              <CloseGlyph size={12} />
            </button>
          </div>
        </header>
        <div className="win-body">
          <AppContent win={win} active={active} setTitle={setTitle} close={close} />
        </div>
        {!maximized &&
          !dialog &&
          RESIZE_DIRS.map((dir) => (
            <div key={dir} className={`win-resize win-resize-${dir}`} onPointerDown={(e) => startResize(e, dir)} />
          ))}
      </section>
    </>
  )
}
