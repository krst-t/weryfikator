import { useEffect, useMemo, useState, type DragEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { fold } from '../../data/web'
import { FILE_MIME } from '../../game/state'
import { ContextMenu, type MenuAnchor, type MenuItem } from '../../os/ContextMenu'
import {
  dateShort,
  FOLDER_IDS,
  FOLDERS,
  sizeKb,
  TYPE_NAMES,
  useFiles,
  windowsPath,
  type FolderId,
  type FsFile,
} from '../../os/fs'
import {
  BackGlyph,
  ChevronRightGlyph,
  FolderIcon,
  RecycleBinIcon,
  RefreshGlyph,
  SearchGlyph,
  SortGlyph,
  ThisPcIcon,
  ViewGlyph,
} from '../../os/icons'
import { useOs } from '../../os/os'
import type { AppProps } from '../AppContent'
import { RecycleBin } from '../RecycleBin'
import { FileIcon, HomeGlyph, UpGlyph } from './fileIcons'
import './explorer.css'

/** Miejsce otwarte w Eksploratorze. */
type Loc = 'home' | 'thispc' | 'recycle' | FolderId
type SortKey = 'name' | 'modified' | 'type' | 'size'

const LOC_NAMES: Record<'home' | 'thispc' | 'recycle', string> = { home: 'Strona główna', thispc: 'Ten komputer', recycle: 'Kosz' }
const locName = (l: Loc) => (l in FOLDERS ? FOLDERS[l as FolderId].name : LOC_NAMES[l as keyof typeof LOC_NAMES])
const isFolder = (l: Loc): l is FolderId => l in FOLDERS

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Nazwa' },
  { key: 'modified', label: 'Data modyfikacji' },
  { key: 'type', label: 'Typ' },
  { key: 'size', label: 'Rozmiar' },
]

function compare(a: FsFile, b: FsFile, key: SortKey) {
  switch (key) {
    case 'name':
      return a.name.localeCompare(b.name, 'pl')
    case 'modified':
      return a.modified.getTime() - b.modified.getTime()
    case 'type':
      return TYPE_NAMES[a.type].name.localeCompare(TYPE_NAMES[b.type].name, 'pl')
    case 'size':
      return a.bytes - b.bytes
  }
}

const countLabel = (n: number) => `${n} ${n === 1 ? 'element' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'elementy' : 'elementów'}`

type Menu = { items: MenuItem[]; anchor: MenuAnchor }

/** Eksplorator plików Windows 11: Strona główna, Ten komputer, foldery użytkownika, Kosz. */
export function Explorer({ win, setTitle }: AppProps) {
  const { openApp } = useOs()
  const files = useFiles()
  const start: Loc = win.app === 'thispc' ? 'thispc' : win.app === 'recycle' ? 'recycle' : 'home'
  const [hist, setHist] = useState<{ list: Loc[]; i: number }>({ list: [start], i: 0 })
  const loc = hist.list[hist.i]
  const [view, setView] = useState<'details' | 'icons'>('details')
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: 'modified', desc: true })
  const [selected, setSelected] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [menu, setMenu] = useState<Menu | null>(null)

  useEffect(() => setTitle(locName(loc)), [loc, setTitle])

  // menu zamyka klik gdziekolwiek poza nim (także poza oknem) i Esc
  useEffect(() => {
    if (!menu) return
    const onDown = (e: MouseEvent) => {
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

  const go = (to: Loc) => {
    if (to === loc) return
    setHist((h) => ({ list: [...h.list.slice(0, h.i + 1), to], i: h.i + 1 }))
    setSelected(null)
    setQuery('')
  }
  const step = (d: -1 | 1) => {
    const i = hist.i + d
    if (i < 0 || i >= hist.list.length) return
    setHist((h) => ({ ...h, i }))
    setSelected(null)
    setQuery('')
  }
  const up = isFolder(loc) ? 'thispc' : loc === 'thispc' ? 'home' : null

  // pliki widoczne w tym miejscu: zawartość folderu albo „Ostatnie” na stronie głównej
  const items = useMemo(() => {
    const here = loc === 'home' ? files : isFolder(loc) ? files.filter((f) => f.folder === loc) : []
    const q = fold(query.trim())
    const shown = q ? here.filter((f) => fold(f.name).includes(q)) : here
    const sorted = [...shown].sort((a, b) => compare(a, b, loc === 'home' ? 'modified' : sort.key))
    return loc === 'home' || sort.desc ? sorted.reverse() : sorted
  }, [files, loc, query, sort])
  const sel = items.find((f) => f.path === selected) ?? null

  const open = (f: FsFile) => openApp(f.type === 'image' ? 'photos' : 'notepad', { path: f.path })
  const properties = (f: FsFile) => openApp('properties', { path: f.path })

  const fileMenu = (f: FsFile): MenuItem[] => [
    { label: 'Otwórz', onClick: () => open(f) },
    { label: 'Otwórz za pomocą', sub: [{ label: TYPE_NAMES[f.type].app, onClick: () => open(f) }] },
    { sep: true },
    {
      label: 'Kopiuj jako ścieżkę',
      shortcut: 'Ctrl+Shift+C',
      onClick: () => void navigator.clipboard?.writeText(`"${windowsPath(f)}"`).catch(() => {}),
    },
    { sep: true },
    { label: 'Właściwości', shortcut: 'Alt+Enter', onClick: () => properties(f) },
  ]
  const viewMenu: MenuItem[] = [
    { label: `${view === 'icons' ? '● ' : ''}Duże ikony`, onClick: () => setView('icons') },
    { label: `${view === 'details' ? '● ' : ''}Szczegóły`, onClick: () => setView('details') },
  ]
  const sortMenu: MenuItem[] = [
    ...SORTS.map((s) => ({ label: `${sort.key === s.key ? '● ' : ''}${s.label}`, onClick: () => setSort((o) => ({ ...o, key: s.key })) })),
    { sep: true },
    { label: `${!sort.desc ? '● ' : ''}Rosnąco`, onClick: () => setSort((o) => ({ ...o, desc: false })) },
    { label: `${sort.desc ? '● ' : ''}Malejąco`, onClick: () => setSort((o) => ({ ...o, desc: true })) },
  ]

  const at = (e: ReactMouseEvent): MenuAnchor => ({ from: 'cursor', x: e.clientX, y: e.clientY })
  const below = (e: ReactMouseEvent): MenuAnchor => {
    const r = e.currentTarget.getBoundingClientRect()
    return { from: 'cursor', x: r.left, y: r.bottom + 2 }
  }

  const onFileContext = (e: ReactMouseEvent, f: FsFile) => {
    e.preventDefault()
    e.stopPropagation()
    setSelected(f.path)
    setMenu({ items: fileMenu(f), anchor: at(e) })
  }

  const fileProps = (f: FsFile) => ({
    className: selected === f.path ? 'selected' : '',
    draggable: f.type === 'image',
    onMouseDown: () => setSelected(f.path),
    onDoubleClick: () => open(f),
    onContextMenu: (e: ReactMouseEvent) => onFileContext(e, f),
    onDragStart: (e: DragEvent) => {
      if (f.type !== 'image') return
      e.dataTransfer.setData(FILE_MIME, f.image.file)
      e.dataTransfer.setData('text/plain', windowsPath(f))
      e.dataTransfer.effectAllowed = 'copy'
    },
  })

  const fileList = (
    <div className={`fx-list ${view}`} role="listbox" aria-label={locName(loc)}>
      {view === 'details' && (
        <div className="fx-row fx-head">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSort((o) => ({ key: s.key, desc: o.key === s.key ? !o.desc : s.key === 'modified' }))}
            >
              {s.label}
              {sort.key === s.key && loc !== 'home' && <span className="fx-sort">{sort.desc ? '▾' : '▴'}</span>}
            </button>
          ))}
        </div>
      )}
      {items.map((f) => {
        const p = fileProps(f)
        return view === 'details' ? (
          <div role="option" aria-selected={selected === f.path} {...p} className={`fx-row ${p.className}`} key={f.path}>
            <span className="fx-name">
              <FileIcon file={f} size={20} />
              {f.name}
            </span>
            <span>{dateShort(f.modified)}</span>
            <span>{TYPE_NAMES[f.type].name}</span>
            <span className="fx-size">{sizeKb(f.bytes)}</span>
          </div>
        ) : (
          <div role="option" aria-selected={selected === f.path} {...p} className={`fx-tile ${p.className}`} key={f.path}>
            <FileIcon file={f} size={72} />
            <span>{f.name}</span>
          </div>
        )
      })}
    </div>
  )

  let content: ReactNode
  if (loc === 'recycle') content = <RecycleBin />
  else if (loc === 'thispc') {
    content = (
      <>
        <Section title="Foldery">
          <div className="fx-folders">
            {FOLDER_IDS.map((id) => (
              <button key={id} className="fx-folder" onDoubleClick={() => go(id)} onKeyDown={(e) => e.key === 'Enter' && go(id)}>
                <FolderIcon size={40} />
                <span>{FOLDERS[id].name}</span>
              </button>
            ))}
          </div>
        </Section>
        <Section title="Urządzenia i dyski">
          <div className="fx-drive">
            <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden>
              <rect x="5" y="14" width="38" height="20" rx="3" fill="#d9d9d9" stroke="#9a9a9a" />
              <rect x="9" y="27" width="6" height="2.5" rx="1" fill="#4cc2ff" />
              <path d="M24 17h15" stroke="#9a9a9a" strokeWidth="2" />
            </svg>
            <div>
              <b>Dysk lokalny (C:)</b>
              <span className="fx-drive-bar">
                <span style={{ width: '53%' }} />
              </span>
              <span className="fx-muted">Wolne: 112 GB z 237 GB</span>
            </div>
          </div>
        </Section>
      </>
    )
  } else if (loc === 'home') {
    content = (
      <>
        <Section title="Szybki dostęp">
          <div className="fx-folders">
            {FOLDER_IDS.map((id) => (
              <button key={id} className="fx-folder" onDoubleClick={() => go(id)} onKeyDown={(e) => e.key === 'Enter' && go(id)}>
                <FolderIcon size={40} />
                <span>
                  {FOLDERS[id].name}
                  <span className="fx-muted">Przypięte</span>
                </span>
              </button>
            ))}
          </div>
        </Section>
        <Section title="Ostatnie">{items.length ? fileList : <p className="fx-muted fx-pad">Brak ostatnio używanych plików.</p>}</Section>
      </>
    )
  } else {
    content = items.length ? fileList : <p className="folder-empty">{query ? 'Żaden element nie pasuje do wyszukiwania.' : 'Ten folder jest pusty.'}</p>
  }

  const count = loc === 'thispc' ? FOLDER_IDS.length + 1 : loc === 'recycle' ? 0 : items.length

  return (
    <div
      className="fx"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return
        if (e.key === 'Backspace' || (e.altKey && e.key === 'ArrowLeft')) step(-1)
        else if (e.altKey && e.key === 'ArrowRight') step(1)
        else if (sel && e.key === 'Enter' && e.altKey) properties(sel)
        else if (sel && e.key === 'Enter') open(sel)
        else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          const i = items.findIndex((f) => f.path === selected)
          const next = items[Math.max(0, Math.min(items.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]
          if (next) setSelected(next.path)
        } else return
        e.preventDefault()
      }}
    >
      <div className="fx-addressbar">
        <button className="fx-tool" title="Wstecz (Alt+Strzałka w lewo)" disabled={hist.i === 0} onClick={() => step(-1)}>
          <BackGlyph size={16} />
        </button>
        <button className="fx-tool flip" title="Dalej (Alt+Strzałka w prawo)" disabled={hist.i >= hist.list.length - 1} onClick={() => step(1)}>
          <BackGlyph size={16} />
        </button>
        <button className="fx-tool" title="W górę" disabled={!up} onClick={() => up && go(up)}>
          <UpGlyph size={16} />
        </button>
        <button className="fx-tool" title="Odśwież" onClick={() => setSelected(null)}>
          <RefreshGlyph size={16} />
        </button>
        <div className="fx-crumbs">
          <LocIcon loc={loc} />
          {isFolder(loc) && (
            <>
              <ChevronRightGlyph size={10} />
              <button onClick={() => go('thispc')}>Ten komputer</button>
            </>
          )}
          <ChevronRightGlyph size={10} />
          <button onClick={() => setSelected(null)}>{locName(loc)}</button>
        </div>
        <label className="fx-search">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Wyszukaj: ${locName(loc)}`} disabled={loc === 'thispc' || loc === 'recycle'} />
          <SearchGlyph size={14} />
        </label>
      </div>

      <div className="fx-commands">
        <button className="fx-cmd" disabled>
          <span className="fx-plus">+</span> Nowy
        </button>
        <span className="fx-sep" />
        <button className="fx-cmd" onClick={(e) => setMenu({ items: sortMenu, anchor: below(e) })} disabled={!isFolder(loc)}>
          <SortGlyph size={16} /> Sortuj
        </button>
        <button className="fx-cmd" onClick={(e) => setMenu({ items: viewMenu, anchor: below(e) })}>
          <ViewGlyph size={16} /> Widok
        </button>
        <span className="fx-sep" />
        <button
          className="fx-cmd"
          title="Zobacz więcej"
          onClick={(e) =>
            setMenu({
              anchor: below(e),
              items: [
                { label: 'Właściwości', shortcut: 'Alt+Enter', onClick: () => sel && properties(sel) },
                { label: 'Kopiuj jako ścieżkę', onClick: () => sel && void navigator.clipboard?.writeText(`"${windowsPath(sel)}"`).catch(() => {}) },
              ],
            })
          }
        >
          <span className="fx-more">···</span>
        </button>
      </div>

      <div className="fx-body">
        <nav className="fx-nav">
          <NavItem active={loc === 'home'} onClick={() => go('home')} icon={<HomeGlyph size={16} />} label="Strona główna" />
          <div className="fx-nav-sep" />
          {FOLDER_IDS.map((id) => (
            <NavItem key={id} active={loc === id} onClick={() => go(id)} icon={<FolderIcon size={16} />} label={FOLDERS[id].name} />
          ))}
          <div className="fx-nav-sep" />
          <NavItem active={loc === 'thispc'} onClick={() => go('thispc')} icon={<ThisPcIcon size={16} />} label="Ten komputer" />
          <NavItem active={loc === 'recycle'} onClick={() => go('recycle')} icon={<RecycleBinIcon size={16} />} label="Kosz" />
        </nav>
        <main
          className="fx-main"
          tabIndex={-1}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
          onContextMenu={(e) => {
            e.preventDefault()
            setMenu({
              anchor: at(e),
              items: [
                { label: 'Widok', Icon: ViewGlyph, sub: viewMenu },
                { label: 'Sortuj według', Icon: SortGlyph, sub: isFolder(loc) ? sortMenu : [] },
                { label: 'Odśwież', Icon: RefreshGlyph, onClick: () => setSelected(null) },
              ],
            })
          }}
        >
          {content}
        </main>
      </div>

      <div className="fx-status">
        <span>{countLabel(count)}</span>
        {sel && (
          <span>
            Zaznaczono 1 element, {sizeKb(sel.bytes)}
          </span>
        )}
      </div>

      {menu && <ContextMenu key={JSON.stringify(menu.anchor)} items={menu.items} anchor={menu.anchor} onClose={() => setMenu(null)} />}
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="fx-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function NavItem({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: ReactNode; label: string }) {
  return (
    <button className={`fx-nav-item${active ? ' active' : ''}`} onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

function LocIcon({ loc }: { loc: Loc }) {
  if (loc === 'home') return <HomeGlyph size={16} />
  if (loc === 'thispc') return <ThisPcIcon size={16} />
  if (loc === 'recycle') return <RecycleBinIcon size={16} />
  return <FolderIcon size={16} />
}
