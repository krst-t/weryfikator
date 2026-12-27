import { useState } from 'react'
import { hostOf, siteOf } from '../../data/web'
import { REGISTRY_BY_ID } from '../../data/web/registries'
import type { RegistryId, WebBlock } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import { useEdgeNav } from './nav'
import { Blocks, SiteFrame } from './SitePage'
import { registryUrl } from './url'

/** Wynik VirusTotal dla adresu, którego nikt nie zgłosił: brak wykryć to nie gwarancja. */
const cleanScan = (q: string): WebBlock[] => [
  { t: 'h2', text: hostOf(q.trim().replace(/^https?:\/\//, '')) },
  { t: 'p', text: '0 z 94 skanerów oznaczyło ten adres jako niebezpieczny.' },
  { t: 'note', text: 'Skanery rozpoznają głównie strony, które ktoś już zgłosił.' },
]

/** Rejestr albo wyszukiwarka z polem zapytania (src/data/web/registries.ts). */
export function RegistryPage({ id, q }: { id: RegistryId; q: string }) {
  const nav = useEdgeNav()
  const web = useWeb()
  const reg = REGISTRY_BY_ID[id]
  const [v, setV] = useState(q)
  const records = web.recordsFor(id, q)
  const scan = id === 'virustotal' && !records.length && /\.[a-z0-9-]{2,}/i.test(q)
  return (
    <SiteFrame site={{ ...siteOf(reg.url), ...reg.site }}>
      <h1 className="reg-h1">{reg.heading}</h1>
      {!q && <p className="reg-intro">{reg.intro}</p>}
      <form
        className="reg-search"
        onSubmit={(e) => {
          e.preventDefault()
          if (v.trim()) nav.navigate(registryUrl(id, v))
        }}
      >
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder={reg.placeholder} aria-label={reg.placeholder} spellCheck={false} autoComplete="off" />
        <button>Szukaj</button>
      </form>
      {records.map((r) => (
        <article key={r.title} className="reg-card">
          <h2>{r.title}</h2>
          {r.sub && <p className="reg-sub">{r.sub}</p>}
          <Blocks blocks={r.blocks} pageUrl={reg.url} />
        </article>
      ))}
      {scan && (
        <article className="reg-card">
          <Blocks blocks={cleanScan(q)} pageUrl={reg.url} />
        </article>
      )}
      {q && !records.length && !scan && (
        <Anchor anchor={web.absenceFor(id, q)} className="reg-none">
          <p>
            Brak wyników dla: <b>{q}</b>
          </p>
          <p>{reg.none || 'Wpisz pełny adres strony, np. przyklad.pl.'}</p>
        </Anchor>
      )}
    </SiteFrame>
  )
}
