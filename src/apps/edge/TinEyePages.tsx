import { useState } from 'react'
import { Art } from '../../data/art'
import { useWeb } from '../../game/web'
import { Anchor } from '../../game/Anchor'
import { FilePicker, ImageDrop } from './imageInput'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { tineyeUrl } from './url'
import { useImageInput } from './useImageInput'

const Logo = () => (
  <Link url="tineye.com" className="te-logo">
    Tin<b>Eye</b>
  </Link>
)

/** TinEye: odwrotne wyszukiwanie obrazem. */
export function TinEyeHome() {
  const nav = useEdgeNav()
  const input = useImageInput()
  const [picker, setPicker] = useState(false)
  const [link, setLink] = useState('')
  const [error, setError] = useState(false)
  return (
    <ImageDrop className="svc te te-home" toUrl={tineyeUrl}>
      <Logo />
      <p className="te-claim">Sprawdź, gdzie obraz pojawił się w sieci i kiedy znaleziono go tam po raz pierwszy.</p>
      <div className="te-box">
        <button className="te-upload" onClick={() => setPicker(true)}>
          ⬆ Prześlij obraz
        </button>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const key = input.fromLink(link)
            if (key) nav.navigate(tineyeUrl(key))
            else setError(true)
          }}
        >
          <input
            value={link}
            onChange={(e) => {
              setLink(e.target.value)
              setError(false)
            }}
            placeholder="Wklej lub wpisz adres obrazu"
            spellCheck={false}
          />
          <button disabled={!link.trim()} aria-label="Szukaj">
            🔍
          </button>
        </form>
      </div>
      {error && <p className="te-error">Nie udało się pobrać obrazu spod tego adresu.</p>}
      <p className="te-hint">Możesz też przeciągnąć tu plik z Eksploratora plików.</p>
      {picker && (
        <FilePicker
          onClose={() => setPicker(false)}
          onPick={(path) => {
            setPicker(false)
            const key = input.fromPath(path)
            if (key) nav.navigate(tineyeUrl(key))
          }}
        />
      )}
    </ImageDrop>
  )
}

/** '15.04.2019' → 20190415 */
const dayKey = (d: string) => Number(d.split('.').reverse().join(''))

type Sort = 'oldest' | 'newest' | 'size'

/** Wyniki TinEye: domyślnie od najstarszego, bo najstarsze znalezienie zwykle prowadzi do źródła. */
export function TinEyeResults({ file }: { file: string }) {
  const web = useWeb()
  const image = web.imageByFile(file)
  const [sort, setSort] = useState<Sort>('oldest')
  const matches = (image ? web.tineyeMatches(image.art) : []).slice().sort((a, b) => {
    if (sort === 'size') return parseInt(b.size) - parseInt(a.size)
    const d = dayKey(a.firstSeen) - dayKey(b.firstSeen)
    return sort === 'oldest' ? d : -d
  })
  return (
    <ImageDrop className="svc te te-results" toUrl={tineyeUrl}>
      <header className="te-header">
        <Logo />
      </header>
      <div className="te-body">
        <aside className="te-query">
          {image ? (
            <div className="te-frame">
              <Art id={image.art} alt={image.alt} />
            </div>
          ) : (
            <p>Nie można wczytać obrazu.</p>
          )}
          <span>{file}</span>
          {image && (
            <span>
              {image.meta.width} × {image.meta.height}
            </span>
          )}
        </aside>
        <main>
          <div className="te-bar">
            <b>{matches.length ? `Znaleziono ${matches.length} ${matches.length === 1 ? 'wynik' : matches.length < 5 ? 'wyniki' : 'wyników'}` : 'Brak wyników'}</b>
            {matches.length > 1 && (
              <label>
                Sortuj:{' '}
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  <option value="oldest">Najstarsze</option>
                  <option value="newest">Najnowsze</option>
                  <option value="size">Największy obraz</option>
                </select>
              </label>
            )}
          </div>
          {matches.length === 0 && (
            <Anchor anchor={image && web.imageAbsence(image.art)} className="te-none">
              TinEye nie znalazł tego obrazu na żadnej innej stronie.
            </Anchor>
          )}
          {matches.map((m) => (
            <Anchor key={m.url} anchor={m.anchor} className="te-match">
              {image && (
                <span className="te-thumb">
                  <Art id={image.art} alt="" />
                </span>
              )}
              <div>
                <b className="te-site">{m.site}</b>
                <Link url={m.url} newTab className="te-title">
                  {m.title}
                </Link>
                <span className="te-meta">
                  Pierwsze znalezienie: <b>{m.firstSeen}</b> · {m.size}
                </span>
              </div>
            </Anchor>
          ))}
        </main>
      </div>
    </ImageDrop>
  )
}
