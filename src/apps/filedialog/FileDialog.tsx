import { useState } from 'react'
import { FileIcon } from '../explorer/fileIcons'
import {
  dateShort,
  FOLDER_IDS,
  FOLDERS,
  INVALID_NAME,
  sizeKb,
  TYPE_NAMES,
  useFiles,
  withExtension,
  type FolderId,
} from '../../os/fs'
import { FolderIcon } from '../../os/icons'
import './filedialog.css'

type Props = {
  mode: 'open' | 'save'
  /** proponowana nazwa pliku (zapis) */
  defaultName?: string
  /** folder, w którym okno się otwiera; przeglądarki zaczynają w Pobranych */
  folder?: FolderId
  /** zapis: nazwa już z rozszerzeniem, po ewentualnym potwierdzeniu zastąpienia pliku */
  onConfirm: (folder: FolderId, name: string) => void
  onCancel: () => void
}

/** Klasyczne okno „Otwórz” / „Zapisz jako” Windows: foldery po lewej, pliki w środku, nazwa pliku na dole. */
export function FileDialog({ mode, defaultName = '', folder: startFolder = 'downloads', onConfirm, onCancel }: Props) {
  const save = mode === 'save'
  const files = useFiles()
  const [folder, setFolder] = useState<FolderId>(startFolder)
  const [name, setName] = useState(defaultName)
  const [error, setError] = useState<string | null>(null)
  const [replace, setReplace] = useState<string | null>(null)

  // w oknie widać tylko pliki pasujące do filtra typu (obrazy JPG)
  const shown = files.filter((f) => f.folder === folder && f.type === 'image').sort((a, b) => a.name.localeCompare(b.name, 'pl'))

  const confirm = (override?: string) => {
    const typed = (override ?? name).trim()
    if (!typed) return
    if (INVALID_NAME.test(typed)) {
      setError('Nazwa pliku nie może zawierać żadnego z następujących znaków: \\ / : * ? " < > |')
      return
    }
    const finalName = withExtension(typed)
    const exists = shown.some((f) => f.name.toLowerCase() === finalName.toLowerCase())
    if (save) {
      if (exists && replace !== finalName) return setReplace(finalName)
      onConfirm(folder, finalName)
    } else if (exists) {
      onConfirm(folder, shown.find((f) => f.name.toLowerCase() === finalName.toLowerCase())!.name)
    } else {
      setError(`Nie znaleziono pliku ${typed}. Sprawdź nazwę pliku i spróbuj ponownie.`)
    }
  }

  const pickFolder = (id: FolderId) => {
    setFolder(id)
    setError(null)
    setReplace(null)
  }

  return (
    <div
      className="fd"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !replace) {
          e.preventDefault()
          onCancel()
        }
      }}
    >
      <div className="fd-path" aria-label="Ścieżka">
        <FolderIcon size={16} />
        <span>Ten komputer</span>›<span>{FOLDERS[folder].name}</span>
      </div>
      <div className="fd-body">
        <nav className="fd-nav" aria-label="Foldery">
          {FOLDER_IDS.map((id) => (
            <button key={id} className={id === folder ? 'active' : ''} onClick={() => pickFolder(id)}>
              <FolderIcon size={16} />
              {FOLDERS[id].name}
            </button>
          ))}
        </nav>
        <div className="fd-files" role="listbox" aria-label={FOLDERS[folder].name}>
          <div className="fd-row fd-head">
            <span>Nazwa</span>
            <span>Data modyfikacji</span>
            <span>Typ</span>
            <span className="fd-size">Rozmiar</span>
          </div>
          {shown.length === 0 && <p className="fd-empty">Żaden element nie pasuje do kryteriów wyszukiwania.</p>}
          {shown.map((f) => (
            <div
              key={f.path}
              role="option"
              aria-selected={name === f.name}
              className={`fd-row${name === f.name ? ' selected' : ''}`}
              onClick={() => {
                setName(f.name)
                setError(null)
                setReplace(null)
              }}
              onDoubleClick={() => confirm(f.name)}
            >
              <span className="fd-name">
                <FileIcon file={f} size={20} />
                {f.name}
              </span>
              <span>{dateShort(f.modified)}</span>
              <span>{TYPE_NAMES[f.type].name}</span>
              <span className="fd-size">{sizeKb(f.bytes)}</span>
            </div>
          ))}
        </div>
      </div>
      <form
        className="fd-foot"
        onSubmit={(e) => {
          e.preventDefault()
          confirm()
        }}
      >
        <label htmlFor="fd-name">Nazwa pliku:</label>
        <input
          id="fd-name"
          autoFocus
          value={name}
          spellCheck={false}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            setName(e.target.value)
            setError(null)
            setReplace(null)
          }}
        />
        <label htmlFor="fd-type">{save ? 'Zapisz jako typ:' : 'Typ pliku:'}</label>
        <select id="fd-type" defaultValue="jpg">
          <option value="jpg">Obraz JPEG (*.jpg)</option>
        </select>
        <div className="fd-buttons">
          <button className="primary" disabled={!name.trim()}>
            {save ? 'Zapisz' : 'Otwórz'}
          </button>
          <button type="button" onClick={onCancel}>
            Anuluj
          </button>
        </div>
      </form>
      {error && (
        <div className="fd-alert" role="alertdialog" aria-label="Błąd">
          <div>
            <p>{error}</p>
            <button autoFocus onClick={() => setError(null)}>
              OK
            </button>
          </div>
        </div>
      )}
      {replace && (
        <div className="fd-alert" role="alertdialog" aria-label="Potwierdź zapis">
          <div>
            <p>
              {replace} już istnieje.
              <br />
              Czy chcesz go zamienić?
            </p>
            <button autoFocus className="primary" onClick={() => onConfirm(folder, replace)}>
              Tak
            </button>
            <button onClick={() => setReplace(null)}>Nie</button>
          </div>
        </div>
      )}
    </div>
  )
}
