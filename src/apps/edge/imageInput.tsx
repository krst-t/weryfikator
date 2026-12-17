import { useState, type DragEvent, type ReactNode } from 'react'
import { FILE_MIME } from '../../game/state'
import { CloseGlyph } from '../../os/icons'
import { FileDialog } from '../filedialog/FileDialog'
import { useEdgeNav } from './nav'

/** Wspólne dla Google Lens i TinEye: skąd wziąć obraz do wyszukiwania. */

/** Okno „Otwórz” Windows nad stroną: gracz sam szuka pliku w folderach (zdjęcie musi wcześniej zapisać z przeglądarki). */
export function FilePicker({ onPick, onClose }: { onPick: (path: string) => void; onClose: () => void }) {
  return (
    <div className="file-picker-backdrop" onMouseDown={onClose}>
      <div className="file-picker" role="dialog" aria-label="Otwórz" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <span>Otwórz</span>
          <button aria-label="Zamknij" onClick={onClose}>
            <CloseGlyph size={10} />
          </button>
        </header>
        <FileDialog mode="open" onCancel={onClose} onConfirm={(folder, name) => onPick(`${folder}/${name}`)} />
      </div>
    </div>
  )
}

/** Obszar, na który można upuścić obraz (plik z Eksploratora albo Zdjęć); `toUrl` = strona wyników dla tego obrazu. */
export function ImageDrop({ className, toUrl, children }: { className: string; toUrl: (file: string) => string; children: ReactNode }) {
  const nav = useEdgeNav()
  const [over, setOver] = useState(false)
  const hasFile = (e: DragEvent) => e.dataTransfer.types.includes(FILE_MIME)
  return (
    <div
      className={`${className}${over ? ' drop' : ''}`}
      onDragOver={(e) => {
        if (!hasFile(e)) return
        e.preventDefault()
        e.dataTransfer.dropEffect = 'copy'
        setOver(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false)
      }}
      onDrop={(e) => {
        setOver(false)
        if (!hasFile(e)) return
        e.preventDefault()
        nav.navigate(toUrl(e.dataTransfer.getData(FILE_MIME)))
      }}
    >
      {children}
    </div>
  )
}
