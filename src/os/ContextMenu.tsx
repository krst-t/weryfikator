import { useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { ChevronRightGlyph } from './icons'
import { TASKBAR_HEIGHT } from './windows/state'

export type MenuItem =
  | { sep: true }
  | {
      label: string
      Icon?: ComponentType<{ size?: number }>
      shortcut?: string
      /** brak akcji: pozycja tylko zamyka menu */
      onClick?: () => void
      /** pozycja z podmenu; pusta lista = sama strzałka (podmenu jeszcze nie istnieje) */
      sub?: MenuItem[]
    }

/** Skąd wyrasta menu: spod kursora, znad paska zadań (wyśrodkowane na x) albo z boku pozycji nadrzędnej. */
export type MenuAnchor =
  | { from: 'cursor'; x: number; y: number }
  | { from: 'taskbar'; x: number }
  | { from: 'parent'; left: number; right: number; y: number }

const GAP = 8

function place(a: MenuAnchor, w: number, h: number) {
  const screenW = window.innerWidth
  const bottom = window.innerHeight - TASKBAR_HEIGHT
  switch (a.from) {
    // menu „odbija” od krawędzi ekranu
    case 'cursor':
      return { left: a.x + w > screenW ? a.x - w : a.x, top: a.y + h > bottom - 4 ? Math.max(4, a.y - h) : a.y }
    case 'taskbar':
      return { left: Math.max(GAP, Math.min(a.x - w / 2, screenW - w - GAP)), top: Math.max(GAP, bottom - GAP - h) }
    case 'parent':
      return { left: a.right + w > screenW ? a.left - w : a.right, top: Math.max(GAP, Math.min(a.y, bottom - GAP - h)) }
  }
}

type Props = { items: MenuItem[]; anchor: MenuAnchor; onClose: () => void }

/** Menu kontekstowe Windows 11 (prawy przycisk), z podmenu otwieranym po najechaniu. */
export function ContextMenu({ items, anchor, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ left: 0, top: 0 })
  const [sub, setSub] = useState<{ items: MenuItem[]; index: number; anchor: MenuAnchor } | null>(null)
  const hasIcons = items.some((it) => 'label' in it && it.Icon)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const next = place(anchor, el.offsetWidth, el.offsetHeight)
    setPos((cur) => (cur.left === next.left && cur.top === next.top ? cur : next))
  }, [anchor, items])

  const openSub = (el: HTMLElement, index: number, subItems?: MenuItem[]) => {
    if (!subItems?.length) return setSub(null)
    const r = el.getBoundingClientRect()
    setSub({ items: subItems, index, anchor: { from: 'parent', left: r.left, right: r.right, y: r.top - 5 } })
  }

  return (
    <>
      <div
        ref={ref}
        className={`ctx-menu acrylic${anchor.from === 'cursor' ? '' : ' compact'}`}
        style={pos}
        onMouseDown={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        {items.map((it, i) =>
          'sep' in it ? (
            <div key={i} className="ctx-sep" />
          ) : (
            <button
              key={i}
              className={`ctx-item${sub?.index === i ? ' open' : ''}`}
              onPointerEnter={(e) => openSub(e.currentTarget, i, it.sub)}
              onClick={(e) => {
                if (it.sub) return openSub(e.currentTarget, i, it.sub)
                onClose()
                it.onClick?.()
              }}
            >
              {hasIcons && <span className="ctx-icon">{it.Icon && <it.Icon size={16} />}</span>}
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
      {sub && <ContextMenu key={sub.index} items={sub.items} anchor={sub.anchor} onClose={onClose} />}
    </>
  )
}
