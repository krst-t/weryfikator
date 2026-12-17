import { useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import {
  BrushGlyph,
  ChevronRightGlyph,
  DisplayGlyph,
  MoreOptionsGlyph,
  NewGlyph,
  RefreshGlyph,
  SortGlyph,
  TerminalGlyph,
  ViewGlyph,
} from './icons'

type Item =
  | { sep: true }
  | { label: string; Icon?: ComponentType<{ size?: number }>; sub?: boolean; shortcut?: string }

/** Menu kontekstowe pulpitu Windows 11 (prawy przycisk na tle). */
const DESKTOP_ITEMS: Item[] = [
  { label: 'Widok', Icon: ViewGlyph, sub: true },
  { label: 'Sortuj według', Icon: SortGlyph, sub: true },
  { label: 'Odśwież', Icon: RefreshGlyph },
  { sep: true },
  { label: 'Nowy', Icon: NewGlyph, sub: true },
  { sep: true },
  { label: 'Ustawienia ekranu', Icon: DisplayGlyph },
  { label: 'Personalizuj', Icon: BrushGlyph },
  { sep: true },
  { label: 'Otwórz w terminalu', Icon: TerminalGlyph },
  { sep: true },
  { label: 'Pokaż więcej opcji', Icon: MoreOptionsGlyph, shortcut: 'Shift+F10' },
]

export function ContextMenu({ x, y, onClose }: { x: number; y: number; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ left: x, top: y })

  // nie wychodź poza ekran (jak w Windows: menu „odbija” od krawędzi)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    const maxY = window.innerHeight - 48 - 4
    setPos({
      left: x + width > window.innerWidth ? x - width : x,
      top: y + height > maxY ? Math.max(4, y - height) : y,
    })
  }, [x, y])

  return (
    <div
      ref={ref}
      className="ctx-menu acrylic"
      style={pos}
      onMouseDown={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {DESKTOP_ITEMS.map((it, i) =>
        'sep' in it ? (
          <div key={i} className="ctx-sep" />
        ) : (
          <button key={i} className="ctx-item" onClick={it.sub ? undefined : onClose}>
            <span className="ctx-icon">{it.Icon && <it.Icon size={16} />}</span>
            <span className="ctx-label">{it.label}</span>
            {it.shortcut && <span className="ctx-shortcut">{it.shortcut}</span>}
            {it.sub && (
              <span className="ctx-chevron">
                <ChevronRightGlyph size={12} />
              </span>
            )}
          </button>
        ),
      )}
    </div>
  )
}
