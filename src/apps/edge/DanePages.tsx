import { useState } from 'react'
import { useWeb } from '../../game/web'
import type { Dataset } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { daneSearchUrl, datasetUrl } from './url'

/** Portal otwartych danych dane.gov.pl: wyszukiwarka zbiorów i podgląd tabeli. */
export function DanePage({ q, dataset }: { q: string | null; dataset: string | null }) {
  const web = useWeb()
  const d = dataset ? web.datasetById(dataset) : undefined
  return (
    <div className="svc dg">
      <header className="dg-header">
        <Link url="dane.gov.pl" className="dg-logo">
          <span className="dg-flag" />
          dane.gov.pl
        </Link>
        <span className="dg-tagline">Otwarte dane instytucji publicznych</span>
      </header>
      <div className="dg-hero">
        <DaneSearch initial={q ?? ''} />
      </div>
      <main className="dg-main">{d ? <DatasetView d={d} /> : <Results q={q ?? ''} />}</main>
    </div>
  )
}

function DaneSearch({ initial }: { initial: string }) {
  const nav = useEdgeNav()
  const [v, setV] = useState(initial)
  return (
    <form
      className="dg-search"
      onSubmit={(e) => {
        e.preventDefault()
        nav.navigate(daneSearchUrl(v))
      }}
    >
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Szukaj danych, np. stan wody, ludność, bilety" aria-label="Szukaj danych" spellCheck={false} />
      <button>Szukaj</button>
    </form>
  )
}

function Results({ q }: { q: string }) {
  const web = useWeb()
  const list = web.searchDatasets(q)
  return (
    <>
      <p className="dg-count">
        {q ? (
          <>
            Wyniki dla „{q}”: {list.length}
          </>
        ) : (
          'Najnowsze zbiory danych'
        )}
      </p>
      {list.length === 0 && (
        <Anchor anchor={web.absenceFor('dane', q)} className="dg-empty">
          Brak wyników dla: <b>{q}</b>. Spróbuj innych słów.
        </Anchor>
      )}
      {list.map((d) => (
        <article key={d.id} className="dg-item">
          <Link url={datasetUrl(d.id)} className="dg-title">
            {d.title}
          </Link>
          <p>{d.description}</p>
          <span className="dg-meta">
            Dostawca: {d.publisher} · Aktualizacja: {d.updated}
          </span>
        </article>
      ))}
    </>
  )
}

function DatasetView({ d }: { d: Dataset }) {
  return (
    <article className="dg-dataset">
      <p className="dg-crumbs">
        <Link url="dane.gov.pl/pl/search">Dane</Link> › Zbiór danych
      </p>
      <h1>{d.title}</h1>
      <dl className="dg-facts">
        <dt>Dostawca</dt>
        <dd>{d.publisher}</dd>
        <dt>Data aktualizacji</dt>
        <dd>{d.updated}</dd>
        <dt>Opis</dt>
        <dd>{d.description}</dd>
      </dl>
      <h2>Podgląd danych</h2>
      <div className="dg-table" style={{ gridTemplateColumns: `repeat(${d.columns.length}, minmax(0, 1fr))` }}>
        <div className="dg-row dg-head">
          {d.columns.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        {d.rows.map((r, i) => (
          <Anchor key={i} anchor={d.anchors?.[i]} className="dg-row">
            {r.map((c, k) => (
              <span key={k}>{c}</span>
            ))}
          </Anchor>
        ))}
      </div>
      {d.note && <p className="dg-note">{d.note}</p>}
    </article>
  )
}
