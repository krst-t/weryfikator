import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Attachment } from '../../game/types'
import { useWeb } from '../../game/web'
import { ContextMenu, type MenuAnchor, type MenuItem } from '../../os/ContextMenu'
import { useSystem } from '../../os/system/state'
import { BackGlyph, CloseGlyph, RefreshGlyph, SearchGlyph } from '../../os/icons'
import { EDGE_OPEN_URL, useOs, type EdgeOpenUrlDetail } from '../../os/os'
import type { AppProps } from '../AppContent'
import { FAVORITES, FAVORITE_FOLDERS } from './favorites'
import { Anchor } from '../../game/Anchor'
import { hostOf } from '../../data/web'
import { EdgeNavContext, type EdgeNav } from './nav'
import { PageView } from './PageView'
import { canonical, displayUrl, NEW_TAB, resolveInput, tabInfo } from './url'
import './edge.css'

type Tab = {
  id: number
  history: string[]
  index: number
  /** strona się „ładuje” (pasek postępu); liczba = numer ładowania */
  loading: number | null
  /** zwiększany przy odświeżeniu, żeby strona zaczęła od nowa */
  reloads: number
}

const newTab = (id: number, url: string): Tab => ({ id, history: [url], index: 0, loading: null, reloads: 0 })
const urlOf = (t: Tab) => t.history[t.index]

/** Microsoft Edge: karty, pasek adresu, historia i symulowane strony (Google, Google Lens, serwisy). */
export function Edge({ win }: AppProps) {
  const { online } = useSystem()
  const { openApp } = useOs()
  const web = useWeb()
  const [menu, setMenu] = useState<{ items: MenuItem[]; anchor: MenuAnchor } | null>(null)
  const [tabs, setTabs] = useState<Tab[]>(() => [newTab(1, win.params?.url ? canonical(win.params.url) : NEW_TAB)])
  const [currentId, setCurrentId] = useState(1)
  const [draft, setDraft] = useState<string | null>(null)
  const nextId = useRef(2)
  const loads = useRef(0)
  const address = useRef<HTMLInputElement>(null)
  const tab = tabs.find((t) => t.id === currentId) ?? tabs[0]
  const url = urlOf(tab)
  // pasek adresu i okienko połączenia mogą być dowodem (np. nazwa xn--… zamiast nazwy banku)
  const page = web.pageAt(url)
  const [siteInfo, setSiteInfo] = useState<string | null>(null)

  const update = (id: number, change: (t: Tab) => Tab) => setTabs((ts) => ts.map((t) => (t.id === id ? change(t) : t)))

  /** krótkie „ładowanie” strony, jak w prawdziwej przeglądarce */
  const load = (id: number) => {
    const n = ++loads.current
    update(id, (t) => ({ ...t, loading: n }))
    setTimeout(() => update(id, (t) => (t.loading === n ? { ...t, loading: null } : t)), 250 + Math.random() * 350)
  }

  const navigate = (id: number, to: string) => {
    update(id, (t) => (urlOf(t) === to ? t : { ...t, history: [...t.history.slice(0, t.index + 1), to], index: t.index + 1 }))
    setDraft(null)
    load(id)
  }

  const openTab = (to: string) => {
    const id = nextId.current++
    setTabs((ts) => {
      const at = ts.findIndex((t) => t.id === currentId) + 1
      return [...ts.slice(0, at), newTab(id, to), ...ts.slice(at)]
    })
    setCurrentId(id)
    setDraft(null)
    if (to === NEW_TAB) requestAnimationFrame(() => address.current?.focus())
    else load(id)
  }

  const closeTab = (id: number) => {
    if (tabs.length === 1) {
      // ostatnia karta: zamiast zamykać okno, zostaje pusta karta
      setTabs([newTab(nextId.current++, NEW_TAB)])
      setCurrentId(nextId.current - 1)
      return
    }
    const i = tabs.findIndex((t) => t.id === id)
    const rest = tabs.filter((t) => t.id !== id)
    setTabs(rest)
    if (id === currentId) setCurrentId(rest[Math.min(i, rest.length - 1)].id)
  }

  const go = (delta: -1 | 1) => {
    const i = tab.index + delta
    if (i < 0 || i >= tab.history.length) return
    update(tab.id, (t) => ({ ...t, index: i }))
    load(tab.id)
  }
  const reload = () => {
    update(tab.id, (t) => ({ ...t, reloads: t.reloads + 1 }))
    load(tab.id)
  }

  // link z innej aplikacji (np. z Komunikatora) otwiera się w nowej karcie tego okna
  const openTabRef = useRef(openTab)
  useEffect(() => {
    openTabRef.current = openTab
  })
  useEffect(() => {
    const onOpen = (e: Event) => {
      const { id, url: to } = (e as CustomEvent<EdgeOpenUrlDetail>).detail
      if (id === win.id) openTabRef.current(canonical(to))
    }
    window.addEventListener(EDGE_OPEN_URL, onOpen)
    return () => window.removeEventListener(EDGE_OPEN_URL, onOpen)
  }, [win.id])

  // menu zamyka klik gdziekolwiek poza nim (także poza oknem) i Esc
  useEffect(() => {
    if (!menu) return
    const onDown = (e: globalThis.MouseEvent) => {
      if (!(e.target as Element).closest('.ctx-menu')) setMenu(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null)
    window.addEventListener('mousedown', onDown, true)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDown, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const at = (e: MouseEvent): MenuAnchor => ({ from: 'cursor', x: e.clientX, y: e.clientY })

  /** menu obrazu, jak w Edge: zapis wymaga okna „Zapisz jako”, w którym gracz wybiera folder i nazwę */
  const imageMenu = (e: MouseEvent, image: Attachment, imageUrl: string) => {
    e.preventDefault()
    setMenu({
      anchor: at(e),
      items: [
        { label: 'Otwórz obraz w nowej karcie', onClick: () => openTab(canonical(imageUrl)) },
        { label: 'Zapisz obraz jako…', onClick: () => openApp('saveas', { image }) },
        { label: 'Kopiuj obraz' },
        { label: 'Kopiuj adres obrazu', onClick: () => void navigator.clipboard?.writeText(`https://${imageUrl}`).catch(() => {}) },
      ],
    })
  }

  /** prawy przycisk na reszcie strony: podstawowe polecenia przeglądarki */
  const pageMenu = (e: MouseEvent) => {
    if (e.defaultPrevented) return
    e.preventDefault()
    const items: MenuItem[] = []
    if (tab.index > 0) items.push({ label: 'Wstecz', shortcut: 'Alt+Strzałka w lewo', onClick: () => go(-1) })
    if (tab.index < tab.history.length - 1) items.push({ label: 'Dalej', shortcut: 'Alt+Strzałka w prawo', onClick: () => go(1) })
    items.push({ label: 'Odśwież', shortcut: 'Ctrl+R', onClick: reload })
    setMenu({ anchor: at(e), items })
  }

  const nav: EdgeNav = {
    url,
    navigate: (to) => navigate(tab.id, canonical(to)),
    openTab: (to) => openTab(canonical(to)),
    imageMenu,
  }

  return (
    <div
      className="edge"
      onKeyDown={(e) => {
        if ((e.ctrlKey && e.key.toLowerCase() === 'l') || e.key === 'F6') {
          e.preventDefault()
          address.current?.focus()
        } else if (e.key === 'F5' || (e.ctrlKey && e.key.toLowerCase() === 'r')) {
          e.preventDefault()
          reload()
        } else if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault()
          go(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <div className="edge-tabs" role="tablist">
        {tabs.map((t) => {
          const info = tabInfo(urlOf(t), web)
          return (
            <div
              key={t.id}
              role="tab"
              aria-selected={t.id === tab.id}
              className={`edge-tab${t.id === tab.id ? ' active' : ''}`}
              title={info.title}
              onMouseDown={(e) => e.button === 0 && setCurrentId(t.id)}
              onAuxClick={(e) => e.button === 1 && closeTab(t.id)}
            >
              {t.loading !== null ? (
                <span className="edge-tab-spinner" />
              ) : (
                <span className="edge-favicon" style={{ background: info.color }} data-snip-ignore>
                  {info.letter}
                </span>
              )}
              <span className="edge-tab-title">{info.title}</span>
              <button
                className="edge-tab-close"
                aria-label="Zamknij kartę"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => closeTab(t.id)}
              >
                <CloseGlyph size={10} />
              </button>
            </div>
          )
        })}
        <button className="edge-newtab" title="Nowa karta" aria-label="Nowa karta" onClick={() => openTab(NEW_TAB)}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      </div>

      <div className="edge-toolbar">
        <button className="edge-tool" title="Wstecz (Alt+Strzałka w lewo)" disabled={tab.index === 0} onClick={() => go(-1)}>
          <BackGlyph size={16} />
        </button>
        <button
          className="edge-tool flip"
          title="Dalej (Alt+Strzałka w prawo)"
          disabled={tab.index >= tab.history.length - 1}
          onClick={() => go(1)}
        >
          <BackGlyph size={16} />
        </button>
        <button className="edge-tool" title="Odśwież (F5)" onClick={reload}>
          <RefreshGlyph size={16} />
        </button>
        <Anchor key={url} anchor={draft === null && tab.loading === null ? page?.addressAnchor : undefined} className="edge-address-wrap">
        <form
          className="edge-address"
          onSubmit={(e) => {
            e.preventDefault()
            const to = resolveInput(draft ?? '')
            if (to) navigate(tab.id, to)
            address.current?.blur()
          }}
        >
          {url === NEW_TAB || draft !== null ? (
            <SearchGlyph size={14} />
          ) : (
            <button
              type="button"
              className="edge-lock"
              title="Wyświetl informacje o witrynie"
              aria-label="Wyświetl informacje o witrynie"
              onClick={() => setSiteInfo(siteInfo === url ? null : url)}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
                <rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          )}
          <input
            ref={address}
            value={draft ?? displayUrl(url)}
            placeholder="Wyszukaj lub wprowadź adres internetowy"
            spellCheck={false}
            onFocus={(e) => {
              setDraft(e.currentTarget.value)
              e.currentTarget.select()
            }}
            onBlur={() => setDraft(null)}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setDraft(null)
                e.currentTarget.blur()
              }
            }}
          />
        </form>
        </Anchor>
        {siteInfo === url && url !== NEW_TAB && (
          <Anchor anchor={page?.lockAnchor} className="edge-siteinfo">
            <b>{hostOf(url)}</b>
            <p>Połączenie jest bezpieczne. Certyfikat jest ważny.</p>
            <p>Dane wysyłane do tej witryny są szyfrowane.</p>
          </Anchor>
        )}
      </div>

      <nav className="edge-favs" aria-label="Pasek ulubionych">
        {FAVORITES.map((f) => (
          <button
            key={f.url}
            className="edge-fav"
            title={`https://${f.url}`}
            onClick={(e) => (e.ctrlKey ? openTab(f.url) : navigate(tab.id, f.url))}
            onAuxClick={(e) => e.button === 1 && openTab(f.url)}
            onMouseDown={(e) => e.button === 1 && e.preventDefault()}
          >
            <span className="edge-favicon" style={{ background: f.color }} data-snip-ignore>
              {f.letter}
            </span>
            {f.label}
          </button>
        ))}
        {FAVORITE_FOLDERS.map((f) => (
          <button
            key={f.label}
            className="edge-fav folder"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setMenu({
                anchor: { from: 'cursor', x: r.left, y: r.bottom + 2 },
                items: f.items.map((it) => ({ label: it.label, onClick: () => navigate(tab.id, it.url) })),
              })
            }}
          >
            {f.label} <span aria-hidden="true">▾</span>
          </button>
        ))}
      </nav>

      {/* adres trafia do wycinków z Narzędzia Wycinanie */}
      <div className="edge-view" onContextMenu={pageMenu} data-url={url === NEW_TAB ? undefined : url}>
        {tab.loading !== null && <div className="edge-progress" />}
        <EdgeNavContext.Provider value={nav}>
          {tab.loading === null && (
            <PageView key={`${tab.id}:${tab.index}:${tab.reloads}`} url={url} online={online} />
          )}
        </EdgeNavContext.Provider>
      </div>
      {menu && <ContextMenu key={JSON.stringify(menu.anchor)} items={menu.items} anchor={menu.anchor} onClose={() => setMenu(null)} />}
    </div>
  )
}
