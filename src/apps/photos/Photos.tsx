import { useEffect, useState } from 'react'
import { Art } from '../../data/art'
import { FILE_MIME } from '../../game/state'
import { FOLDERS, useFile } from '../../os/fs'
import { useOs } from '../../os/os'
import type { AppProps } from '../AppContent'
import './photos.css'

/** Zdjęcia: przeglądarka jednego obrazu, otwieranego z Eksploratora. */
export function Photos({ win, setTitle }: AppProps) {
  const file = useFile(win.params?.path)
  const { openApp } = useOs()
  const [zoom, setZoom] = useState(100)

  useEffect(() => setTitle(file ? `Zdjęcia – ${file.name}` : 'Zdjęcia'), [file, setTitle])

  if (!file || file.type !== 'image') {
    return (
      <div className="ph ph-empty">
        <p>Otwórz zdjęcie z Eksploratora plików (dwuklik na pliku).</p>
      </div>
    )
  }
  return (
    <div className="ph">
      <div className="ph-bar">
        <span className="ph-name">{file.name}</span>
        <span className="ph-folder">{FOLDERS[file.folder].name}</span>
        <span className="ph-spacer" />
        <button onClick={() => setZoom((z) => Math.max(25, z - 25))} aria-label="Pomniejsz">
          −
        </button>
        <span className="ph-zoom">{zoom}%</span>
        <button onClick={() => setZoom((z) => Math.min(300, z + 25))} aria-label="Powiększ">
          +
        </button>
        <button className="ph-info" onClick={() => openApp('properties', { path: file.path })} title="Właściwości pliku">
          Właściwości
        </button>
      </div>
      <div className="ph-stage">
        <figure
          draggable
          style={{ width: `${zoom * 0.8}%` }}
          onDragStart={(e) => {
            e.dataTransfer.setData(FILE_MIME, file.image.file)
            e.dataTransfer.effectAllowed = 'copy'
          }}
        >
          <Art id={file.image.art} alt={file.image.alt} />
        </figure>
      </div>
    </div>
  )
}
