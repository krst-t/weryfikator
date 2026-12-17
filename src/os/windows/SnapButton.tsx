import { useEffect, useRef, useState } from 'react'
import { MaximizeGlyph, RestoreDownGlyph } from '../icons'
import { workArea, zoneStyle, type Zone } from './state'

/** Układy przyciągania jak w Windows 11: połowy, 2/3 + 1/3, połowa i dwie ćwiartki, cztery ćwiartki. */
const LAYOUTS: Zone[][] = [
  ['left', 'right'],
  ['left23', 'right13'],
  ['left', 'tr', 'br'],
  ['tl', 'tr', 'bl', 'br'],
]
const ZONE_NAMES: Record<Zone, string> = {
  max: 'Cały ekran',
  left: 'Lewa połowa',
  right: 'Prawa połowa',
  left23: 'Lewe dwie trzecie',
  right13: 'Prawa jedna trzecia',
  tl: 'Lewa górna ćwiartka',
  tr: 'Prawa górna ćwiartka',
  bl: 'Lewa dolna ćwiartka',
  br: 'Prawa dolna ćwiartka',
}
const FLYOUT = { w: 236, h: 164 }
const OPEN_DELAY = 400
const CLOSE_DELAY = 250

type Props = { maximized: boolean; onToggle: () => void; onSnap: (zone: Zone) => void }

/** Przycisk maksymalizacji; po najechaniu pokazuje układy przyciągania. */
export function SnapButton({ maximized, onToggle, onSnap }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const show = () => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const area = workArea()
    setPos({
      left: Math.max(4, Math.min(r.left + r.width / 2 - FLYOUT.w / 2, area.w - FLYOUT.w - 4)),
      top: r.bottom + FLYOUT.h > area.h ? r.top - FLYOUT.h : r.bottom,
    })
  }
  const close = () => {
    clearTimeout(timer.current)
    setPos(null)
  }

  return (
    <div
      ref={ref}
      className="win-snap"
      onPointerEnter={(e) => {
        clearTimeout(timer.current)
        if (e.pointerType === 'mouse' && e.buttons === 0) timer.current = window.setTimeout(show, OPEN_DELAY)
      }}
      onPointerLeave={() => {
        clearTimeout(timer.current)
        timer.current = window.setTimeout(close, CLOSE_DELAY)
      }}
    >
      <button
        className="win-ctl"
        aria-label={maximized ? 'Przywróć w dół' : 'Maksymalizuj'}
        onClick={() => {
          close()
          onToggle()
        }}
      >
        {maximized ? <RestoreDownGlyph size={12} /> : <MaximizeGlyph size={12} />}
      </button>
      {pos && (
        <div className="snap-flyout" style={{ ...pos, width: FLYOUT.w, height: FLYOUT.h }}>
          {LAYOUTS.map((zones, i) => (
            <div key={i} className="snap-layout">
              {zones.map((zone) => (
                <button
                  key={zone}
                  style={zoneStyle(zone)}
                  aria-label={ZONE_NAMES[zone]}
                  onClick={() => {
                    close()
                    onSnap(zone)
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
