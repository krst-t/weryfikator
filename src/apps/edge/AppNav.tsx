import { useEffect, useState, type ReactNode } from 'react'
import { ContextMenu, type MenuAnchor, type MenuItem } from '../../os/ContextMenu'
import { useOs } from '../../os/os'
import { EdgeNavContext, type EdgeNav } from './nav'

/**
 * Treść stron poza Edge (Poczta, Łącze z telefonem): linki otwierają się w Edge,
 * a prawy przycisk na obrazie pozwala go zapisać na dysk.
 */
export function AppNav({ children }: { children: ReactNode }) {
  const { openUrl, openApp } = useOs()
  const [menu, setMenu] = useState<{ items: MenuItem[]; anchor: MenuAnchor } | null>(null)
  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent) => !(e.target as Element).closest('.ctx-menu') && setMenu(null)
    window.addEventListener('mousedown', close, true)
    return () => window.removeEventListener('mousedown', close, true)
  }, [menu])
  const nav: EdgeNav = {
    url: '',
    navigate: openUrl,
    openTab: openUrl,
    imageMenu: (e, image) => {
      e.preventDefault()
      setMenu({
        anchor: { from: 'cursor', x: e.clientX, y: e.clientY },
        items: [{ label: 'Zapisz obraz jako…', onClick: () => openApp('saveas', { image }) }, { label: 'Kopiuj obraz' }],
      })
    },
  }
  return (
    <EdgeNavContext.Provider value={nav}>
      {children}
      {menu && <ContextMenu key={JSON.stringify(menu.anchor)} items={menu.items} anchor={menu.anchor} onClose={() => setMenu(null)} />}
    </EdgeNavContext.Provider>
  )
}
