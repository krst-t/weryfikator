import { useState } from 'react'
import { Art } from '../../data/art'
import { siteOf } from '../../data/web'
import { useWeb } from '../../game/web'
import { Anchor } from '../../game/Anchor'
import { CameraGlyph } from './GooglePages'
import { FilePicker, ImageDrop } from './imageInput'
import { useImageInput } from './useImageInput'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { lensUrl } from './url'

/** Google Lens: wyszukiwanie obrazem. */
export function LensHome() {
  const nav = useEdgeNav()
  const input = useImageInput()
  const [picker, setPicker] = useState(false)
  const [link, setLink] = useState('')
  const [error, setError] = useState(false)
  return (
    <ImageDrop className="lens-home" toUrl={lensUrl}>
      <div className="lens-title">
        <CameraGlyph size={28} /> Google Lens
      </div>
      <div className="lens-card">
        <div className="lens-drop">
          <CameraGlyph size={40} />
          <p>
            Przeciągnij tutaj obraz lub{' '}
            <button className="lens-upload" onClick={() => setPicker(true)}>
              prześlij plik
            </button>
          </p>
        </div>
        <div className="lens-or">
          <span>LUB</span>
        </div>
        <form
          className="lens-link"
          onSubmit={(e) => {
            e.preventDefault()
            const key = input.fromLink(link)
            if (key) nav.navigate(lensUrl(key))
            else setError(true)
          }}
        >
          <input
            value={link}
            onChange={(e) => {
              setLink(e.target.value)
              setError(false)
            }}
            placeholder="Wklej link do obrazu"
          />
          <button disabled={!link.trim()}>Szukaj</button>
        </form>
        {error && <p className="lens-error">Nie można otworzyć obrazu z tego linku.</p>}
      </div>
      {picker && (
        <FilePicker
          onClose={() => setPicker(false)}
          onPick={(path) => {
            setPicker(false)
            const key = input.fromPath(path)
            if (key) nav.navigate(lensUrl(key))
          }}
        />
      )}
    </ImageDrop>
  )
}

/** Wyniki Google Lens: obraz po lewej, strony z tym samym obrazem po prawej. */
export function LensResults({ file }: { file: string }) {
  const web = useWeb()
  const image = web.imageByFile(file)
  const matches = image ? web.lensMatches(image.art) : []
  return (
    <ImageDrop className="lens-results" toUrl={lensUrl}>
      <div className="lens-image">
        <Link url="lens.google.com" className="lens-back">
          ← Google Lens
        </Link>
        {image ? (
          <div className="lens-frame">
            <Art id={image.art} alt={image.alt} />
          </div>
        ) : (
          <p>Nie można wczytać obrazu.</p>
        )}
        <span className="lens-file">{file}</span>
      </div>
      <div className="lens-matches">
        <nav className="g-tabs">
          <span>Wszystko</span>
          <span className="active">Dokładne dopasowania</span>
          <span>Produkty</span>
        </nav>
        {matches.length === 0 ? (
          <p className="lens-none">Nie znaleziono stron z tym obrazem.</p>
        ) : (
          <>
            <p className="g-count">Strony, na których pojawia się ten obraz ({matches.length})</p>
            {matches.map((m) => (
              <Anchor key={m.url} anchor={m.anchor} className="lens-match">
                {image && (
                  <span className="lens-thumb">
                    <Art id={m.art ?? image.art} alt="" />
                  </span>
                )}
                <div>
                  <span className="g-result-name">
                    <span className="g-favicon" style={{ background: siteOf(m.url).color }} data-snip-ignore>
                      {m.site[0]}
                    </span>
                    {m.site}
                  </span>
                  <Link url={m.url} newTab className="g-result-title">
                    {m.title}
                  </Link>
                  {m.date && <span className="lens-date">{m.date}</span>}
                </div>
              </Anchor>
            ))}
          </>
        )}
      </div>
    </ImageDrop>
  )
}
