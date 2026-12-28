import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { liveCase, useGame } from '../../game/state'
import { CloseGlyph, SnipIcon } from '../icons'
import { useSystem } from '../system/state'
import { captureClip, type Box } from './capture'
import './snip.css'

/** krótszy bok mniejszy niż tyle pikseli to przypadkowe kliknięcie, a nie wycinek */
const MIN_SIDE = 6

type Drag = { x0: number; y0: number; x1: number; y1: number }

const toBox = (d: Drag): Box => ({
  x: Math.min(d.x0, d.x1),
  y: Math.min(d.y0, d.y1),
  w: Math.abs(d.x1 - d.x0),
  h: Math.abs(d.y1 - d.y0),
})

/**
 * Narzędzie Wycinanie (jak Win+Shift+S w Windows 11): przyciemniony ekran, gracz zaznacza prostokąt,
 * a wycinek trafia do teczki sprawy w toku. Nic na ekranie nie podpowiada, co warto wyciąć.
 */
export function SnipOverlay({ messengerOnTop, onClose }: { messengerOnTop: boolean; onClose: () => void }) {
  const game = useGame()
  const { notify } = useSystem()
  const ref = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState<Drag | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  const finish = (d: Drag) => {
    const box = toBox(d)
    if (Math.min(box.w, box.h) < MIN_SIDE) {
      setDrag(null)
      return
    }
    // nakładka nie może przykrywać tego, co odczytujemy
    if (ref.current) ref.current.style.visibility = 'hidden'
    const clip = captureClip(box)
    onClose()
    const live = liveCase(game)
    if (live) {
      game.addClip(clip)
      // gdy Komunikator jest na wierzchu, nowy wycinek widać w teczce, a dymek by ją zasłonił
      if (messengerOnTop) return
      notify({
        app: 'messenger',
        appName: 'Narzędzie Wycinanie',
        title: 'Wycinek dodany do teczki sprawy',
        body: 'Znajdziesz go w Komunikatorze redakcji, w panelu sprawy. Stamtąd dołączysz go do werdyktu.',
        duration: 3000,
      })
    } else {
      notify({
        app: 'messenger',
        appName: 'Narzędzie Wycinanie',
        title: 'Wycinek nie trafił do teczki',
        body: game.current >= 0 && !game.finished
          ? 'Werdykt w tej sprawie jest już wysłany. Poczekaj na kolejne zgłoszenie od szefowej.'
          : 'Nie masz teraz sprawy w toku.',
        duration: 3000,
      })
    }
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as Element).closest('.snip-bar')) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY })
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag) setDrag({ ...drag, x1: e.clientX, y1: e.clientY })
  }
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag) finish({ ...drag, x1: e.clientX, y1: e.clientY })
  }

  const box = drag && toBox(drag)
  return (
    <div
      ref={ref}
      className={`snip-overlay${box ? ' dragging' : ''}`}
      data-snip-ignore
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onMouseDown={(e) => e.stopPropagation()}
      onContextMenu={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }}
    >
      {box && (
        <div className="snip-rect" style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
          {box.w > 60 && box.h > 24 && (
            <span className="snip-size">
              {Math.round(box.w)} × {Math.round(box.h)}
            </span>
          )}
        </div>
      )}
      {!box && (
        <div className="snip-bar acrylic" role="toolbar" aria-label="Narzędzie Wycinanie">
          <span className="snip-mode active" title="Tryb prostokątny">
            <SnipIcon size={18} />
          </span>
          <span className="snip-hint">Zaznacz fragment ekranu do teczki sprawy</span>
          <button className="snip-close" title="Zamknij (Esc)" aria-label="Zamknij" onClick={onClose}>
            <CloseGlyph size={12} />
          </button>
        </div>
      )}
    </div>
  )
}
