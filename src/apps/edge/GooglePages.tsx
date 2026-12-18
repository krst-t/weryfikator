import { useState, type DragEvent } from 'react'
import { hostOf, siteOf } from '../../data/web'
import type { SearchResult } from '../../data/web/types'
import { useWeb } from '../../game/web'
import { Anchor } from '../../game/Anchor'
import { FILE_MIME } from '../../game/state'
import { SearchGlyph } from '../../os/icons'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { googleSearchUrl, lensUrl } from './url'

export function CameraGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

/** Pole wyszukiwania Google; obraz upuszczony na pole albo kliknięcie aparatu przenosi do Google Lens. */
function SearchBox({ initial = '', big = false }: { initial?: string; big?: boolean }) {
  const nav = useEdgeNav()
  const [q, setQ] = useState(initial)
  const [over, setOver] = useState(false)
  const hasFile = (e: DragEvent) => e.dataTransfer.types.includes(FILE_MIME)
  return (
    <form
      className={`g-box${big ? ' big' : ''}${over ? ' drop' : ''}`}
      onSubmit={(e) => {
        e.preventDefault()
        if (q.trim()) nav.navigate(googleSearchUrl(q))
      }}
      onDragOver={(e) => {
        if (!hasFile(e)) return
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        setOver(false)
        if (!hasFile(e)) return
        e.preventDefault()
        nav.navigate(lensUrl(e.dataTransfer.getData(FILE_MIME)))
      }}
    >
      <SearchGlyph size={big ? 18 : 16} />
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Szukaj" autoComplete="off" spellCheck={false} />
      {q && !big && (
        <button type="button" className="g-box-clear" aria-label="Wyczyść" onClick={() => setQ('')}>
          ×
        </button>
      )}
      <button type="button" className="g-box-lens" title="Szukaj za pomocą obrazu" onClick={() => nav.navigate('lens.google.com')}>
        <CameraGlyph />
      </button>
    </form>
  )
}

/** Strona główna Google. */
export function GoogleHome() {
  return (
    <div className="g-home">
      <div className="g-wordmark">Google</div>
      <SearchBox big />
      <p className="g-home-hint">Wpisz zapytanie i naciśnij Enter. Ikona aparatu otwiera wyszukiwanie obrazem.</p>
    </div>
  )
}

/**
 * Wyniki wyszukiwania. Między wyniki z tła i spraw wplatamy nieprzydatne wypełniacze,
 * a gdy nic nie pasuje, pokazujemy komunikat o braku wyników i wypełniacze pod nim.
 */
export function GoogleResults({ q }: { q: string }) {
  const web = useWeb()
  const main = web.search(q)
  const filler = web.fillerFor(q)
  const results = main.length ? interleave(main, filler) : []
  const count = results.length ? results.length * 1_873_000 + q.length * 13_000 : 0
  return (
    <div className="g-results-page">
      <header className="g-header">
        <Link url="www.google.com" className="g-wordmark small">
          Google
        </Link>
        <SearchBox initial={q} />
      </header>
      <nav className="g-tabs">
        <span className="active">Wszystko</span>
        <span>Grafika</span>
        <span>Wiadomości</span>
        <span>Wideo</span>
        <span>Więcej</span>
      </nav>
      <main className="g-results">
        {results.length ? (
          <>
            <p className="g-count">
              Około {count.toLocaleString('pl-PL')} wyników ({(0.2 + q.length / 100).toFixed(2).replace('.', ',')} s)
            </p>
            {results.map((r) => (
              <Result key={r.url} r={r} />
            ))}
          </>
        ) : (
          <>
            <div className="g-empty">
              <Anchor anchor={web.absenceFor('google', q)} className="g-empty-msg">
                Brak wyników dla: <b>{q}</b>
              </Anchor>
              {filler.length === 0 && (
                <>
                  <p>Sugestie:</p>
                  <ul>
                    <li>Sprawdź, czy wszystkie słowa zostały poprawnie napisane.</li>
                    <li>Spróbuj użyć innych słów kluczowych, np. nazwy miasta i tematu.</li>
                    <li>Spróbuj użyć bardziej ogólnych słów kluczowych.</li>
                  </ul>
                </>
              )}
            </div>
            {filler.length > 0 && (
              <>
                <p className="g-count">Wyniki dla podobnych zapytań</p>
                {filler.map((r) => (
                  <Result key={r.url} r={r} />
                ))}
              </>
            )}
          </>
        )}
      </main>
    </div>
  )
}

/** Wypełniacze trafiają na stałe miejsca listy (3., 6., 9. …), żeby nie odróżniały się położeniem. */
function interleave(main: SearchResult[], filler: SearchResult[]): SearchResult[] {
  const out = [...main]
  filler.forEach((f, i) => out.splice(Math.min(out.length, 2 + i * 3), 0, f))
  return out
}

function Result({ r }: { r: SearchResult }) {
  const site = siteOf(r.url)
  const path = r.url.slice(hostOf(r.url).length).split('/').filter(Boolean).join(' › ')
  return (
    <Anchor anchor={r.anchor} className="g-result">
      <div className="g-result-site">
        <span className="g-favicon" style={{ background: site.color }} data-snip-ignore>
          {site.name[0]}
        </span>
        <div>
          <span className="g-result-name">{site.name}</span>
          <span className="g-result-url">
            https://{hostOf(r.url)}
            {path && ` › ${path}`}
          </span>
        </div>
      </div>
      <Link url={r.url} className="g-result-title">
        {r.title}
      </Link>
      <p className="g-result-snippet">
        {r.date && <span className="g-result-date">{r.date} — </span>}
        {r.snippet}
      </p>
    </Anchor>
  )
}
