import { useEffect, useState, type ReactNode } from 'react'
import { EvidenceMark } from '../../game/EvidenceMark'
import type { ImageMeta } from '../../game/types'
import { dateLong, FOLDERS, sizeLong, TYPE_NAMES, useFile, windowsDir, windowsPath, type FsFile } from '../../os/fs'
import { NotepadIcon, PhotosIcon } from '../../os/icons'
import { USER_NAME } from '../../os/user'
import type { AppProps } from '../AppContent'
import { FileIcon } from './fileIcons'
import './explorer.css'

type Tab = 'general' | 'security' | 'details' | 'previous'
const TABS: { id: Tab; label: string }[] = [
  { id: 'general', label: 'Ogólne' },
  { id: 'security', label: 'Zabezpieczenia' },
  { id: 'details', label: 'Szczegóły' },
  { id: 'previous', label: 'Poprzednie wersje' },
]

/** Okno „Właściwości” pliku, jak w Windows: karty Ogólne, Zabezpieczenia, Szczegóły (metadane) i Poprzednie wersje. */
export function Properties({ win, setTitle, close }: AppProps) {
  const file = useFile(win.params?.path)
  const [tab, setTab] = useState<Tab>('general')

  useEffect(() => {
    if (file) setTitle(`Właściwości: ${file.name}`)
  }, [file, setTitle])

  if (!file) return <div className="props-missing">Nie można odnaleźć pliku.</div>

  return (
    <div className="props" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="props-tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="props-page">
        {tab === 'general' && <General f={file} />}
        {tab === 'security' && <Security f={file} />}
        {tab === 'details' && <Details f={file} />}
        {tab === 'previous' && <p className="props-note">Brak poprzednich wersji.</p>}
      </div>
      <div className="props-buttons">
        <button className="primary" onClick={close}>
          OK
        </button>
        <button onClick={close}>Anuluj</button>
        <button disabled>Zastosuj</button>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="props-row">
      <span>{label}</span>
      <span>{children}</span>
    </div>
  )
}

function General({ f }: { f: FsFile }) {
  const t = TYPE_NAMES[f.type]
  const AppIcon = f.type === 'image' ? PhotosIcon : NotepadIcon
  return (
    <>
      <div className="props-head">
        <FileIcon file={f} size={32} />
        <input value={f.name} readOnly aria-label="Nazwa pliku" />
      </div>
      <hr />
      <Row label="Typ pliku:">
        {t.name} ({t.ext})
      </Row>
      <Row label="Otwórz za pomocą:">
        <span className="props-app">
          <AppIcon size={16} /> {t.app}
          <button disabled>Zmień…</button>
        </span>
      </Row>
      <hr />
      <Row label="Lokalizacja:">{windowsDir(f.folder)}</Row>
      <Row label="Rozmiar:">{sizeLong(f.bytes)}</Row>
      <Row label="Rozmiar na dysku:">{sizeLong(Math.ceil(f.bytes / 4096) * 4096)}</Row>
      <hr />
      <Row label="Utworzono:">{dateLong(f.created)}</Row>
      <Row label="Zmodyfikowano:">{dateLong(f.modified)}</Row>
      <Row label="Ostatnio otwarty:">{dateLong(f.modified)}</Row>
      <hr />
      <Row label="Atrybuty:">
        <label>
          <input type="checkbox" disabled /> Tylko do odczytu
        </label>{' '}
        <label>
          <input type="checkbox" disabled /> Ukryty
        </label>
      </Row>
      {f.folder === 'downloads' && (
        <p className="props-note">Zabezpieczenia: ten plik pochodzi z innego komputera i może zostać zablokowany w celu ochrony komputera.</p>
      )}
    </>
  )
}

function Security({ f }: { f: FsFile }) {
  return (
    <>
      <Row label="Nazwa obiektu:">{windowsPath(f)}</Row>
      <p className="props-label">Nazwy grup lub użytkowników:</p>
      <ul className="props-list">
        <li>SYSTEM</li>
        <li>Administratorzy (PC-REDAKCJA\Administratorzy)</li>
        <li>
          {USER_NAME} (PC-REDAKCJA\{USER_NAME})
        </li>
      </ul>
      <p className="props-note">Aby zmienić uprawnienia, kliknij przycisk Edytuj.</p>
    </>
  )
}

type DetailRow = { label: string; value?: string; field?: keyof ImageMeta }

/** Karta Szczegóły: metadane pliku. Data wykonania zdjęcia bywa zupełnie inna niż data pobrania pliku. */
function Details({ f }: { f: FsFile }) {
  const m = f.type === 'image' ? f.image.meta : undefined
  const ev = f.type === 'image' ? f.image.evidence : undefined
  const sections: { title: string; rows: DetailRow[] }[] = [
    {
      title: 'Opis',
      rows: [{ label: 'Tytuł' }, { label: 'Temat' }, { label: 'Klasyfikacja', value: m ? '☆☆☆☆☆' : undefined }, { label: 'Tagi' }, { label: 'Komentarze' }],
    },
  ]
  if (m) {
    sections.push(
      {
        title: 'Pochodzenie',
        rows: [
          { label: 'Autorzy', value: m.author, field: 'author' },
          { label: 'Data wykonania', value: m.taken, field: 'taken' },
          { label: 'Nazwa programu', value: m.software, field: 'software' },
          { label: 'Data nabycia' },
          { label: 'Prawa autorskie', value: m.copyright, field: 'copyright' },
        ],
      },
      {
        title: 'Obraz',
        rows: [
          { label: 'Wymiary', value: `${m.width} x ${m.height}` },
          { label: 'Szerokość', value: `${m.width} pikseli` },
          { label: 'Wysokość', value: `${m.height} pikseli` },
          { label: 'Rozdzielczość pozioma', value: '72 dpi' },
          { label: 'Rozdzielczość pionowa', value: '72 dpi' },
          { label: 'Głębia bitowa', value: '24' },
          { label: 'Reprezentacja kolorów', value: 'sRGB' },
        ],
      },
      {
        title: 'Aparat',
        rows: [
          { label: 'Producent aparatu', value: m.make, field: 'make' },
          { label: 'Model aparatu', value: m.model, field: 'model' },
          { label: 'Przysłona', value: m.fNumber },
          { label: 'Czas naświetlania', value: m.exposure },
          { label: 'Czułość ISO', value: m.iso ? `ISO-${m.iso}` : undefined },
          { label: 'Ogniskowa', value: m.focal },
          { label: 'Lampa błyskowa', value: m.flash },
        ],
      },
    )
    if (m.gps) sections.push({ title: 'GPS', rows: [{ label: 'Współrzędne', value: m.gps, field: 'gps' }] })
  }
  sections.push({
    title: 'Plik',
    rows: [
      { label: 'Nazwa', value: f.name },
      { label: 'Typ elementu', value: TYPE_NAMES[f.type].name },
      { label: 'Ścieżka folderu', value: windowsDir(f.folder) },
      { label: 'Data utworzenia', value: dateLong(f.created) },
      { label: 'Data modyfikacji', value: dateLong(f.modified) },
      { label: 'Rozmiar', value: sizeLong(f.bytes).split(' (')[0] },
      { label: 'Atrybuty', value: 'A' },
      { label: 'Właściciel', value: `PC-REDAKCJA\\${USER_NAME}` },
      { label: 'Folder', value: FOLDERS[f.folder].name },
    ],
  })

  return (
    <div className="props-details">
      <div className="props-grid props-grid-head">
        <span>Właściwość</span>
        <span>Wartość</span>
      </div>
      <div className="props-grid-body">
        {sections.map((s) => (
          <div key={s.title}>
            <div className="props-section">{s.title}</div>
            {s.rows.map((r) => (
              <EvidenceMark key={r.label} evidence={r.field && ev?.[r.field]} className="props-grid">
                <span>{r.label}</span>
                <span>{r.value ?? ''}</span>
              </EvidenceMark>
            ))}
          </div>
        ))}
      </div>
      <button className="props-link" disabled>
        Usuń właściwości i informacje osobiste
      </button>
    </div>
  )
}
