import type { ReactNode } from 'react'
import { SearchGlyph } from '../../os/icons'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { FAVORITES, FAVORITE_FOLDERS, type Favorite } from './favorites'
import { googleSearchUrl } from './url'
import { hostOf, siteOf } from '../../data/web'
import { SitePage } from './SitePage'
import { useWeb } from '../../game/web'

const QUICK_LINKS = [
  ...FAVORITES,
  { label: 'Wikipedia', url: 'pl.wikipedia.org/wiki/Kamieniec_Nadrzeczny', letter: 'W', color: '#54595d' },
  { label: 'Kamieniec24', url: 'kamieniec24.pl', letter: 'K', color: '#c0392b' },
]

/** Nowa karta: wyszukiwanie (Google jako wyszukiwarka domyślna) i szybkie linki. */
export function NewTabPage() {
  const nav = useEdgeNav()
  return (
    <div className="edge-ntp">
      <form
        className="edge-ntp-search"
        onSubmit={(e) => {
          e.preventDefault()
          const q = new FormData(e.currentTarget).get('q')?.toString().trim()
          if (q) nav.navigate(googleSearchUrl(q))
        }}
      >
        <SearchGlyph size={18} />
        <input name="q" placeholder="Wyszukaj w Google" autoComplete="off" />
      </form>
      <QuickLinks items={QUICK_LINKS} />
      {FAVORITE_FOLDERS.map((f) => (
        <section key={f.label} className="edge-ntp-group">
          <h2>{f.label}</h2>
          <QuickLinks items={f.items} />
        </section>
      ))}
    </div>
  )
}

function QuickLinks({ items }: { items: Favorite[] }) {
  return (
    <div className="edge-ntp-links">
      {items.map((l) => (
        <Link key={l.url} url={l.url} className="edge-ntp-link">
          <span className="edge-ntp-icon" style={{ background: l.color }} data-snip-ignore>
            {l.letter}
          </span>
          <span>{l.label}</span>
        </Link>
      ))}
    </div>
  )
}

function ErrorPage({ title, children, code }: { title: string; children: ReactNode; code: string }) {
  return (
    <div className="edge-error">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
        <rect x="8" y="12" width="48" height="36" rx="4" fill="none" stroke="#8a8a8a" strokeWidth="3" />
        <path d="M22 56h20M32 48v8" stroke="#8a8a8a" strokeWidth="3" />
        <path d="M25 24l14 14M39 24L25 38" stroke="#c42b1c" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <h1>{title}</h1>
      {children}
      <p className="edge-error-code">{code}</p>
    </div>
  )
}

export function OfflinePage() {
  return (
    <ErrorPage title="Brak połączenia z Internetem" code="ERR_INTERNET_DISCONNECTED">
      <p>Spróbuj:</p>
      <ul>
        <li>sprawdzić, czy Wi-Fi jest włączone (ikona sieci w prawym dolnym rogu ekranu),</li>
        <li>połączyć się ponownie z siecią Wi-Fi,</li>
        <li>wyłączyć tryb samolotowy.</li>
      </ul>
    </ErrorPage>
  )
}

export function NotFoundPage({ host }: { host: string }) {
  return (
    <ErrorPage title="Hmm… nie można uzyskać dostępu do tej strony" code="DNS_PROBE_FINISHED_NXDOMAIN">
      <p>
        Sprawdź, czy adres <b>{host}</b> jest wpisany poprawnie.
      </p>
      <p>
        <Link url={googleSearchUrl(host)}>Wyszukaj „{host}” w Google</Link>
      </p>
    </ErrorPage>
  )
}

/** Strona 404 w wyglądzie serwisu: serwis istnieje, ale pod tym adresem nie ma strony. */
export function MissingPage({ url }: { url: string }) {
  const site = siteOf(url)
  const anchor = useWeb().absenceFor('strona', url)
  return (
    <SitePage
      page={{
        url,
        title: `404 – Nie znaleziono strony | ${site.name}`,
        blocks: [
          { t: 'h1', text: '404 – Nie znaleziono strony', anchor },
          { t: 'p', text: 'Strona, której szukasz, nie istnieje albo została usunięta. Sprawdź, czy adres jest wpisany poprawnie.' },
          { t: 'links', title: 'Co możesz zrobić', items: [{ label: `Przejdź na stronę główną serwisu ${site.name}`, url: hostOf(url) }] },
        ],
      }}
    />
  )
}
