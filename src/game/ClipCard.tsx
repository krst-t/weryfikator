import type { ReactNode } from 'react'
import { Art } from '../data/art'
import type { Clip } from './types'

type Props = {
  clip: Clip
  /** przyciski albo ocena pod wycinkiem */
  children?: ReactNode
  className?: string
  /** przeciąganie z teczki do dowodów werdyktu */
  onDragStart?: (e: React.DragEvent<HTMLElement>) => void
}

/**
 * Wycinek ekranu tak, jak go zrobił gracz: surowy tekst albo fragment ilustracji i źródło.
 * Bez opisu gry, bo to gracz ma ocenić, czego dowodzi.
 */
export function ClipCard({ clip, children, className = '', onDragStart }: Props) {
  const { art, lines, source } = clip
  const url = source.url && readableUrl(source.url)
  return (
    <figure className={`clip ${className}`} draggable={!!onDragStart} onDragStart={onDragStart}>
      <div className="clip-shot">
        {art && (
          <div className="clip-art" style={{ aspectRatio: `${art.box[2]} / ${art.box[3]}` }}>
            <Art id={art.id} box={art.box} alt="Wycięty fragment ilustracji" />
          </div>
        )}
        {lines.length > 0 && (
          <div className="clip-text">
            {lines.map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        )}
        {!art && lines.length === 0 && <p className="clip-blank">Fragment ekranu bez tekstu</p>}
      </div>
      <figcaption className="clip-src" title={url ? `https://${url}` : source.title}>
        {url ? `${source.title} · ${url}` : source.title}
      </figcaption>
      {children}
    </figure>
  )
}

/** Adres z polskimi znakami zamiast %C3%B3 i spacjami zamiast „+”. */
function readableUrl(url: string): string {
  try {
    return decodeURI(url).replace(/\+/g, ' ')
  } catch {
    return url
  }
}
