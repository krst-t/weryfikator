import { useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { APPS, DESKTOP_ICONS, type AppId } from './apps'

type Rect = { x: number; y: number; w: number; h: number }

type Props = {
  onOpen: (id: AppId) => void
  onBackgroundMouseDown: () => void
}

/** Ikony pulpitu: klik zaznacza, Ctrl+klik dodaje, przeciąganie po tle rysuje prostokąt zaznaczenia. */
export function DesktopIcons({ onOpen, onBackgroundMouseDown }: Props) {
  const [selected, setSelected] = useState<Set<AppId>>(new Set())
  const [band, setBand] = useState<Rect | null>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const iconRefs = useRef<Partial<Record<AppId, HTMLDivElement | null>>>({})

  const startBand = (e: ReactMouseEvent) => {
    if (e.button !== 0 || e.target !== areaRef.current) return
    onBackgroundMouseDown()
    const ox = e.clientX
    const oy = e.clientY
    const additive = e.ctrlKey
    const base = additive ? new Set(selected) : new Set<AppId>()
    setSelected(base)

    const move = (ev: MouseEvent) => {
      const r = {
        x: Math.min(ox, ev.clientX),
        y: Math.min(oy, ev.clientY),
        w: Math.abs(ev.clientX - ox),
        h: Math.abs(ev.clientY - oy),
      }
      setBand(r)
      const next = new Set(base)
      for (const id of DESKTOP_ICONS) {
        const el = iconRefs.current[id]
        if (!el) continue
        const b = el.getBoundingClientRect()
        const hit = b.left < r.x + r.w && b.right > r.x && b.top < r.y + r.h && b.bottom > r.y
        if (hit) next.add(id)
      }
      setSelected(next)
    }
    const up = () => {
      setBand(null)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }

  const clickIcon = (e: ReactMouseEvent, id: AppId) => {
    e.stopPropagation()
    onBackgroundMouseDown() // zamyka menu Start / kontekstowe, jak w Windows
    if (e.ctrlKey) {
      const next = new Set(selected)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      setSelected(next)
    } else {
      setSelected(new Set([id]))
    }
  }

  return (
    <div className="desktop-area" ref={areaRef} onMouseDown={startBand}>
      {DESKTOP_ICONS.map((id) => {
        const { Icon, name } = APPS[id]
        return (
          <div
            key={id}
            ref={(el) => {
              iconRefs.current[id] = el
            }}
            className={`desktop-icon${selected.has(id) ? ' selected' : ''}`}
            onMouseDown={(e) => clickIcon(e, id)}
            onContextMenu={() => {
              if (!selected.has(id)) setSelected(new Set([id]))
            }}
            onDoubleClick={() => onOpen(id)}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpen(id)}
          >
            <Icon size={48} />
            <span>{name}</span>
          </div>
        )
      })}
      {band && (
        <div className="selection-band" style={{ left: band.x, top: band.y, width: band.w, height: band.h }} />
      )}
    </div>
  )
}
