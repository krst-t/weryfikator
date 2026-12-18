import { describe, expect, it } from 'vitest'
import { CASE_BY_ID, CASES } from '../data/cases'
import { BACKGROUND, buildWeb, CASE_WEB, FILLER, hostOf, isKnownHost, queryMatches, webForCase } from '../data/web'
import type { WebContent } from '../data/web/types'
import { anchorsIn } from './collect'

const urls = (c: WebContent) => ({
  results: (c.results ?? []).map((r) => r.url),
  pages: (c.pages ?? []).map((p) => p.url),
  profiles: (c.profiles ?? []).map((p) => p.url),
  whois: (c.whois ?? []).map((w) => w.domain),
  archive: (c.archive ?? []).map((a) => a.url),
})

describe('wypełniacze', () => {
  it('nie mają kotwic, stron ani innych treści poza wynikami', () => {
    expect(anchorsIn([FILLER]).size).toBe(0)
    expect(FILLER.pages ?? []).toHaveLength(0)
    for (const k of ['profiles', 'whois', 'archive', 'lens', 'tineye', 'datasets', 'places', 'absences'] as const) expect(FILLER[k], k).toBeUndefined()
    expect((FILLER.results ?? []).length).toBeGreaterThanOrEqual(35)
  })

  it('żaden wypełniacz nie prowadzi do istniejącej strony, a jego serwis jest znany (strona 404)', () => {
    const all = [...BACKGROUND, ...Object.values(CASE_WEB)]
    const pages = new Set(all.flatMap((c) => urls(c).pages))
    for (const r of FILLER.results ?? []) {
      expect(pages.has(r.url), r.url).toBe(false)
      expect(isKnownHost(hostOf(r.url)), r.url).toBe(true)
    }
  })

  it('zapytanie o miasto zwraca też wypełniacze', () => {
    expect(webForCase(null).fillerFor('kamieniec').length).toBeGreaterThan(0)
  })
})

describe('warstwy internetu', () => {
  for (const c of CASES) {
    it(`${c.id}: widać tylko tło, wypełniacze, tę sprawę i jej related`, () => {
      const web = webForCase(c.id)
      const shown = new Set([c.id, ...(c.related ?? [])])
      const mine = [...BACKGROUND, ...[...shown].map((id) => CASE_WEB[id])].map(urls)
      const own = (k: keyof ReturnType<typeof urls>, u: string) => mine.some((m) => m[k].includes(u))
      for (const other of CASES.filter((o) => !shown.has(o.id))) {
        const u = urls(CASE_WEB[other.id])
        for (const p of u.pages) if (!own('pages', p)) expect(web.pageAt(p), `${other.id}: ${p}`).toBeUndefined()
        for (const p of u.profiles) if (!own('profiles', p)) expect(web.profileAt(p), p).toBeUndefined()
        for (const d of u.whois) if (!own('whois', d)) expect(web.whoisFor(d), d).toBeUndefined()
        for (const a of u.archive) if (!own('archive', a)) expect(web.archiveFor(a), a).toBeUndefined()
        for (const r of CASE_WEB[other.id].results ?? []) {
          if (own('results', r.url)) continue
          expect(web.search(r.title).map((x) => x.url), r.url).not.toContain(r.url)
        }
      }
    })
  }

  it('przed pierwszą sprawą widać samo tło: zapytanie o bon niczego nie zwraca', () => {
    expect(webForCase(null).search('bon energetyczny')).toHaveLength(0)
    expect(webForCase('powodz-kamieniec').search('bon energetyczny')).toHaveLength(0)
    expect(webForCase('bon-energetyczny').search('bon energetyczny').length).toBeGreaterThan(0)
  })

  it('sprawa z related widzi treść sprawy, do której nawiązuje', () => {
    const web = buildWeb(['x'], [...BACKGROUND, FILLER, CASE_WEB['bilety-podwyzka'], CASE_WEB['bon-energetyczny']])
    expect(web.pageAt('kamieniec-info24.pl/bon-energetyczny')).toBeDefined()
    expect(CASE_BY_ID['bilety-podwyzka']).toBeDefined()
  })
})

describe('kotwica „brak”', () => {
  const testCase: WebContent = { absences: [{ anchor: 'google:brak:lekarz-jan-zmyslony', tool: 'google', keywords: ['lekarz', 'zmyslon'] }] }
  const web = buildWeb(['test'], [...BACKGROUND, FILLER, testCase])

  it('komunikat o braku wyników ma kotwicę, gdy zapytanie pasuje do słów kluczowych', () => {
    expect(web.search('lekarz Jan Zmyślony')).toHaveLength(0)
    expect(web.absenceFor('google', 'lekarz Jan Zmyślony')).toBe('google:brak:lekarz-jan-zmyslony')
  })

  it('ten sam komunikat przy innym zapytaniu albo narzędziu nie ma kotwicy', () => {
    expect(web.absenceFor('google', 'przepis na pierogi')).toBeUndefined()
    expect(web.absenceFor('dane', 'lekarz Zmyślony')).toBeUndefined()
  })

  it('braki sprawy działają tylko, gdy jej treść jest widoczna', () => {
    expect(webForCase('powodz-kamieniec').absenceFor('google', 'alert RCB powódź')).toBeDefined()
    expect(webForCase('bilety-podwyzka').absenceFor('google', 'alert RCB powódź')).toBeUndefined()
  })

  it('dopasowanie działa jak w wyszukiwarce: początki słów bez polskich znaków', () => {
    expect(queryMatches('Powódź', ['powod'])).toBe(true)
    expect(queryMatches('pogoda', ['powod'])).toBe(false)
  })
})
