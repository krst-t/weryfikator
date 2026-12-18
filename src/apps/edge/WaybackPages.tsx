import { useState } from 'react'
import { hostOf } from '../../data/web'
import { useWeb } from '../../game/web'
import type { ArchivedUrl, Snapshot } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { SitePage } from './SitePage'
import { snapshotUrl, waybackUrl } from './url'

const MONTHS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru']
const MONTHS_LONG = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia']

/** '2026-12-02 08:14' → '2 grudnia 2026' */
const longDate = (at: string) => {
  const [y, m, d] = at.slice(0, 10).split('-').map(Number)
  return `${d} ${MONTHS_LONG[m - 1]} ${y}`
}
const stamp = (at: string) => at.replace(/\D/g, '').padEnd(14, '0')
const times = (n: number) => (n === 1 ? '1 raz' : `${n} razy`)

/** Pasek wyszukiwania archiwum: adres strony → kalendarz kopii. */
function WaybackBar({ initial = '' }: { initial?: string }) {
  const nav = useEdgeNav()
  const [q, setQ] = useState(initial)
  return (
    <form
      className="wb-search"
      onSubmit={(e) => {
        e.preventDefault()
        if (q.trim()) nav.navigate(waybackUrl(q))
      }}
    >
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Wpisz adres strony, np. kamieniec24.pl" spellCheck={false} aria-label="Adres strony" />
      <button>Przeglądaj historię</button>
    </form>
  )
}

const Logo = () => (
  <Link url="web.archive.org" className="wb-logo">
    <span>INTERNET ARCHIVE</span>
    <b>
      Wayback<i>Machine</i>
    </b>
  </Link>
)

/** Strona główna Wayback Machine. */
export function WaybackHome() {
  return (
    <div className="svc wb">
      <div className="wb-home">
        <Logo />
        <p>Przeglądaj dawne wersje stron. Archiwum co jakiś czas zapisuje kopię strony z datą, więc widać, jak wyglądała kiedyś i od kiedy istnieje.</p>
        <WaybackBar />
      </div>
    </div>
  )
}

/** Kalendarz kopii jednego adresu. */
export function WaybackCalendar({ target }: { target: string }) {
  const entry = useWeb().archiveFor(target)
  return (
    <div className="svc wb">
      <header className="wb-header">
        <Logo />
        <WaybackBar initial={target} />
      </header>
      <main className="wb-main">{entry ? <Calendar entry={entry} target={target} /> : <NotArchived target={target} />}</main>
    </div>
  )
}

function NotArchived({ target }: { target: string }) {
  const host = hostOf(target)
  const web = useWeb()
  const root = host !== target && web.archiveFor(host)
  return (
    <div className="wb-none">
      <Anchor anchor={web.absenceFor('wayback', target)} className="wb-none-msg">
        <h1>Wayback Machine nie ma kopii tego adresu.</h1>
        <p>
          <b>https://{target}</b>
        </p>
        <p>Archiwum nigdy nie zapisało tej strony. Może jest nowa albo nikt jej wcześniej nie odwiedzał.</p>
      </Anchor>
      {root && (
        <p>
          Spróbuj samej domeny: <Link url={waybackUrl(host)}>{host}</Link>
        </p>
      )}
    </div>
  )
}

function Calendar({ entry, target }: { entry: ArchivedUrl; target: string }) {
  const snaps = [...entry.snapshots].sort((a, b) => a.at.localeCompare(b.at))
  const years = [...new Set(snaps.map((s) => Number(s.at.slice(0, 4))))]
  const [year, setYear] = useState(years.at(-1)!)
  const first = snaps[0]
  const last = snaps.at(-1)!
  const fromYear = Math.min(years[0], 2012)
  const allYears = Array.from({ length: 2026 - fromYear + 1 }, (_, i) => fromYear + i)
  const max = Math.max(...years.map((y) => snaps.filter((s) => s.at.startsWith(String(y))).length))
  return (
    <>
      <Anchor anchor={entry.anchor} className="wb-summary">
        {snaps.length === 1 ? (
          <>
            Zapisano <b>1 raz</b>: <Link url={snapshotUrl(target, first.at)}>{longDate(first.at)}</Link>. Archiwum nie ma żadnej wcześniejszej kopii.
          </>
        ) : (
          <>
            Zapisano <b>{times(snaps.length)}</b> między <Link url={snapshotUrl(target, first.at)}>{longDate(first.at)}</Link> a{' '}
            <Link url={snapshotUrl(target, last.at)}>{longDate(last.at)}</Link>.
          </>
        )}
      </Anchor>
      <div className="wb-years" role="tablist" aria-label="Lata">
        {allYears.map((y) => {
          const n = snaps.filter((s) => s.at.startsWith(String(y))).length
          return (
            <button key={y} role="tab" aria-selected={y === year} disabled={!n} className={y === year ? 'active' : ''} onClick={() => setYear(y)} title={n ? `${y}: ${times(n)}` : `${y}: brak kopii`}>
              <span className="wb-bar" style={{ height: n ? 6 + (n / max) * 30 : 0 }} />
              {y}
            </button>
          )
        })}
      </div>
      <h2 className="wb-year">{year}</h2>
      <div className="wb-months">
        {MONTHS.map((m, i) => {
          const list = snaps.filter((s) => s.at.startsWith(`${year}-${String(i + 1).padStart(2, '0')}`))
          return (
            <div key={m} className="wb-month">
              <b className="wb-month-name">{m}</b>
              {list.map((s) => (
                <Link key={s.at} url={snapshotUrl(target, s.at)} className="wb-day">
                  {Number(s.at.slice(8, 10))}
                  <small>{s.at.slice(11)}</small>
                </Link>
              ))}
            </div>
          )
        })}
      </div>
    </>
  )
}

/** Jedna kopia strony z paskiem archiwum na górze. Archiwum pokazuje kopię najbliższą podanej dacie. */
export function WaybackSnapshot({ target, at }: { target: string; at: string }) {
  const entry = useWeb().archiveFor(target)
  if (!entry) return <WaybackCalendar target={target} />
  const snaps = [...entry.snapshots].sort((a, b) => a.at.localeCompare(b.at))
  const want = Number(at.padEnd(14, '0'))
  const i = snaps.reduce((best, s, k) => (Math.abs(Number(stamp(s.at)) - want) < Math.abs(Number(stamp(snaps[best].at)) - want) ? k : best), 0)
  const snap: Snapshot = snaps[i]
  return (
    <div className="svc wb-snap">
      <div className="wb-toolbar">
        <Link url="web.archive.org" className="wb-logo small">
          <b>
            Wayback<i>Machine</i>
          </b>
        </Link>
        <div className="wb-toolbar-url">
          <Link url={waybackUrl(target)}>https://{target}</Link>
          <span>
            {times(snaps.length)} · <Link url={waybackUrl(target)}>kalendarz</Link>
          </span>
        </div>
        <div className="wb-toolbar-nav">
          {i > 0 ? <Link url={snapshotUrl(target, snaps[i - 1].at)}>◀ poprzednia</Link> : <span>◀ poprzednia</span>}
          <b>
            {longDate(snap.at)}, {snap.at.slice(11)}
          </b>
          {i < snaps.length - 1 ? <Link url={snapshotUrl(target, snaps[i + 1].at)}>następna ▶</Link> : <span>następna ▶</span>}
        </div>
      </div>
      <div className="wb-archived">
        <SitePage page={{ url: target, title: snap.title, blocks: snap.blocks }} />
      </div>
    </div>
  )
}
