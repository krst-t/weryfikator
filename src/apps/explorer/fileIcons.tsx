import { Art } from '../../data/art'
import type { FsFile } from '../../os/fs'
import { NotepadIcon } from '../../os/icons'

/** Ikona pliku: miniatura zdjęcia albo ikona dokumentu tekstowego. */
export function FileIcon({ file, size }: { file: FsFile; size: number }) {
  if (file.type === 'image') {
    return (
      <span className="fx-thumb" style={{ width: size, height: size }}>
        <Art id={file.image.art} alt="" />
      </span>
    )
  }
  return <NotepadIcon size={size} />
}

export const HomeGlyph = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
    <path d="M2.5 7.2L8 2.5l5.5 4.7V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
)

export const UpGlyph = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
    <path d="M8 13.5V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
)
