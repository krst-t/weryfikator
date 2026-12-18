import { useState, type ReactNode } from 'react'
import { registrableDomain } from '../../data/web'
import { useWeb } from '../../game/web'
import type { WhoisRecord } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { Link } from './Link'
import { useEdgeNav } from './nav'
import { whoisUrl } from './url'

/** whois.com: kto i kiedy zarejestrował domenę. */
export function WhoisPage({ domain }: { domain: string | null }) {
  const nav = useEdgeNav()
  const web = useWeb()
  const [q, setQ] = useState(domain ?? '')
  const key = domain ? registrableDomain(domain) : null
  const rec = key ? web.whoisFor(key) : undefined
  return (
    <div className="svc wh">
      <header className="wh-header">
        <Link url="www.whois.com/whois" className="wh-logo">
          whois<span>.com</span>
        </Link>
        <form
          className="wh-search"
          onSubmit={(e) => {
            e.preventDefault()
            if (q.trim()) nav.navigate(whoisUrl(registrableDomain(q) || q))
          }}
        >
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Wpisz domenę, np. kamieniec24.pl" spellCheck={false} aria-label="Domena" />
          <button>WHOIS</button>
        </form>
      </header>
      <main className="wh-main">
        {!key && <WhoisIntro />}
        {key && !rec && (
          <div className="wh-card">
            <h1>{key}</h1>
            <p>Nie znaleziono danych WHOIS dla tej domeny. Sprawdź, czy nazwa jest wpisana poprawnie (bez spacji, z końcówką, np. .pl).</p>
          </div>
        )}
        {rec && <WhoisResult rec={rec} />}
      </main>
    </div>
  )
}

function WhoisIntro() {
  return (
    <div className="wh-card">
      <h1>Wyszukiwanie WHOIS</h1>
      <p>WHOIS to publiczny rejestr domen. Podaje, kiedy domenę zarejestrowano, kto jest jej abonentem, u jakiego rejestratora i do kiedy jest opłacona.</p>
      <p className="wh-muted">
        Wpisz samą domenę, np. <b>kamieniec24.pl</b>. Adres strony też zadziała: zostanie z niego tylko domena.
      </p>
    </div>
  )
}

function Row({ label, anchor, children }: { label: string; anchor?: string; children: ReactNode }) {
  return (
    <Anchor anchor={anchor} className="wh-row">
      <span className="wh-label">{label}</span>
      <span className="wh-value">{children}</span>
    </Anchor>
  )
}

function WhoisResult({ rec }: { rec: WhoisRecord }) {
  const raw = [
    `DOMAIN NAME:           ${rec.domain}`,
    'registrant type:       ' + (rec.registrant.startsWith('Dane ukryte') ? 'individual' : 'organization'),
    `nameservers:           ${rec.nameservers.join('\n                       ')}`,
    `created:               ${rec.created.split('.').reverse().join('.')} 12:00:00`,
    `last modified:         ${rec.updated.split('.').reverse().join('.')} 12:00:00`,
    `renewal date:          ${rec.expires.split('.').reverse().join('.')} 12:00:00`,
    '',
    'REGISTRAR:',
    rec.registrar,
  ].join('\n')
  return (
    <>
      <div className="wh-card">
        <h1>{rec.domain}</h1>
        <h2>Informacje o domenie</h2>
        <div className="wh-table">
          <Row label="Domena">{rec.domain}</Row>
          <Row label="Data rejestracji" anchor={rec.anchors?.created}>
            {rec.created}
          </Row>
          <Row label="Ostatnia zmiana">{rec.updated}</Row>
          <Row label="Data wygaśnięcia">{rec.expires}</Row>
          <Row label="Rejestrator">{rec.registrar}</Row>
        </div>
        <h2>Abonent</h2>
        <div className="wh-table">
          <Row label="Abonent" anchor={rec.anchors?.registrant}>
            {rec.registrant}
          </Row>
        </div>
        <h2>Serwery nazw</h2>
        <div className="wh-table">
          {rec.nameservers.map((n) => (
            <Row key={n} label="Serwer">
              {n}
            </Row>
          ))}
        </div>
      </div>
      <div className="wh-card">
        <h2>Surowe dane WHOIS</h2>
        <pre className="wh-raw">{raw}</pre>
      </div>
    </>
  )
}
