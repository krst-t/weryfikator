import { describe, expect, it } from 'vitest'
import { CASES } from '../data/cases'
import { CASE_WEB, registrableDomain, webForCase } from '../data/web'
import { registryAt } from '../data/web/registries'

/** Adresy, które obsługuje narzędzie albo generator strony, a nie wpis w danych. */
const TOOL = /^(www\.google\.|www\.ceneo\.pl|dane\.gov\.pl\/pl\/dataset\/|web\.archive\.org|tineye\.com)/

/** Zgłoszenie da się otworzyć, a wyniki, linki i nazwiska autorów w sprawie nie prowadzą donikąd. */
describe('adresy w sprawach', () => {
  for (const c of CASES) {
    it(c.id, () => {
      const web = webForCase(c.id)
      const works = (u: string) => TOOL.test(u) || !!web.pageAt(u) || !!web.profileAt(u) || !!registryAt(u)
      const m = c.material
      const dead: string[] = []
      if ('url' in m && m.url && !works(m.url)) dead.push(`zgłoszenie: ${m.url}`)
      if ('authorUrl' in m && m.authorUrl && !works(m.authorUrl)) dead.push(`autor: ${m.authorUrl}`)
      const own = CASE_WEB[c.id]
      for (const r of own.results ?? []) if (!works(r.url)) dead.push(`wynik: ${r.url}`)
      for (const [art, list] of Object.entries({ ...own.lens, ...own.tineye })) for (const r of list ?? []) if (!works(r.url)) dead.push(`obraz ${art}: ${r.url}`)
      for (const p of [...(own.pages ?? []), ...(own.profiles ?? [])]) {
        const urls = [...JSON.stringify(p).matchAll(/"url":"([^"]+)"/g)].map((x) => x[1])
        for (const u of urls) if (!works(u)) dead.push(`na ${p.url}: ${u}`)
      }
      for (const w of own.whois ?? []) expect(registrableDomain(w.domain), w.domain).toBe(w.domain)
      expect(dead).toEqual([])
    })
  }
})
