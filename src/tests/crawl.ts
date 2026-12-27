import { ART_ANCHORS } from '../data/artAnchors'
import { FAVORITES } from '../apps/edge/favorites'
import { canonical } from '../apps/edge/url'
import { fold, hostOf, registrableDomain, siteOf, webForCase, type Web } from '../data/web'
import { REGISTRIES } from '../data/web/registries'
import type { WebBlock } from '../data/web/types'
import type { ArtId, Case } from '../game/types'
import { inBlocks } from './collect'

/**
 * Udaje ciekawego gracza: zaczyna od zgłoszenia, wpisuje w wyszukiwarki słowa, które widział,
 * klika linki, otwiera profile, sprawdza obrazy, domeny i rejestry. Zwraca kotwice, na które trafił.
 */
const STOP = new Set(['sprawdz', 'czy', 'naprawde', 'jest', 'sie', 'nie', 'tak', 'ten', 'ta', 'to', 'na', 'za', 'od', 'do', 'ze', 'po', 'pod', 'przy', 'dla', 'jak', 'juz', 'tylko', 'ktos', 'moze', 'przez', 'tej', 'tego', 'oraz', 'ale', 'jego', 'ich', 'bez', 'nas', 'was', 'mam', 'byl', 'byla', 'bylo', 'sa', 'co', 'kto', 'gdy', 'lub', 'albo', 'pisze'])

const words = (text: string) =>
  fold(text)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length >= 3 && !STOP.has(w))

const URL_IN_TEXT = /(?:https?:\/\/)?((?:[\p{L}\p{N}-]+\.)+(?:pl|com|net|org|info|online|top|site|shop|eu|de|cz|gov\.pl)(?:\/[^\s„”",)]*)?)/giu
const NUMBER_IN_TEXT = /(?:\+?\d[\d ]{7,}\d)/g
const MAIL_IN_TEXT = /[\w.-]+@[\w.-]+/g

export function crawl(c: Case): Set<string> {
  const web: Web = webForCase(c.id)
  const found = new Set<string>()
  const urls = new Set<string>()
  const hosts = new Set<string>()
  const arts = new Set<ArtId>()
  const queries = new Set<string>()
  const queue: (() => void)[] = []
  const hit = (a: string | undefined) => a && found.add(a)

  /** jedno zapytanie we wszystkich wyszukiwarkach */
  const ask = (q: string) => {
    if (!q.trim() || queries.has(q)) return
    queries.add(q)
    queue.push(() => {
      const results = web.search(q)
      if (!results.length) hit(web.absenceFor('google', q))
      // gracz przegląda pierwszą stronę wyników
      for (const r of results.slice(0, 10)) {
        hit(r.anchor)
        visit(r.url)
      }
      const sets = web.searchDatasets(q)
      if (!sets.length) hit(web.absenceFor('dane', q))
      for (const d of sets) Object.values(d.anchors ?? {}).forEach(hit)
      for (const p of web.searchPlaces(q)) {
        hit(p.anchor)
        hit(p.street?.anchor)
        p.reviews?.forEach((r) => hit(r.anchor))
        if (p.street) art(p.street.art)
      }
      for (const r of REGISTRIES) {
        const recs = web.recordsFor(r.id, q)
        if (!recs.length) hit(web.absenceFor(r.id, q))
        for (const rec of recs) {
          read(rec.title)
          blocks(rec.blocks)
        }
      }
    })
  }

  const domain = (host: string) => {
    if (hosts.has(host)) return
    hosts.add(host)
    queue.push(() => {
      Object.values(web.whoisFor(host)?.anchors ?? {}).forEach((a) => hit(a as string))
      visit(host)
      for (const l of [...(siteOf(host).nav ?? []), ...(siteOf(host).footer ?? [])]) visit(l.url)
      ask(registrableDomain(host))
    })
  }

  const archive = (url: string) => {
    const a = web.archiveFor(url)
    if (!a) return hit(web.absenceFor('wayback', url))
    hit(a.anchor)
    a.snapshots.forEach((s) => blocks(s.blocks))
  }

  const visit = (raw: string) => {
    const url = canonical(raw)
    if (urls.has(url)) return
    urls.add(url)
    queue.push(() => {
      domain(hostOf(url))
      archive(url)
      archive(hostOf(url))
      const page = web.pageAt(url)
      if (page) {
        hit(page.addressAnchor)
        hit(page.lockAnchor)
        blocks(page.blocks)
      }
      const p = web.profileAt(url)
      if (p) {
        hit(p.bioAnchor)
        read(p.name)
        read(p.bio ?? '')
        p.about.forEach((a) => {
          hit(a.anchor)
          read(a.text)
        })
        p.posts.forEach((x) => {
          hit(x.anchor)
          read(x.text)
        })
      }
      if (!page && !p) hit(web.absenceFor('strona', url))
    })
  }

  const art = (id: ArtId) => {
    if (arts.has(id)) return
    arts.add(id)
    queue.push(() => {
      ART_ANCHORS[id]?.forEach((a) => hit(a.anchor))
      for (const m of web.lensMatches(id)) {
        hit(m.anchor)
        visit(m.url)
      }
      const eye = web.tineyeMatches(id)
      if (!eye.length) hit(web.imageAbsence(id))
      for (const m of eye) {
        hit(m.anchor)
        visit(m.url)
      }
      hit(web.aiFor(id).anchor)
      const qr = web.qrFor(id)
      hit(qr?.anchor)
      if (qr) read(qr.text)
    })
  }

  /** przeczytany tekst: adresy, numery i maile, które można sprawdzić */
  const read = (text: string) => {
    for (const m of text.matchAll(URL_IN_TEXT)) visit(m[1])
    for (const m of text.matchAll(NUMBER_IN_TEXT)) ask(m[0].trim())
    for (const m of text.matchAll(MAIL_IN_TEXT)) {
      ask(m[0])
      domain(m[0].split('@')[1])
    }
    // długie identyfikatory, np. adres portfela
    for (const m of text.matchAll(/\b[a-z\d]{20,}\b/g)) ask(m[0])
    // nazwy własne: dwa kolejne słowa wielką literą (firma, osoba, lek), także w cudzysłowie
    for (const m of text.matchAll(/\p{Lu}[\p{L}\d-]+(?:\s+(?:i\s+)?\p{Lu}[\p{L}\d-]+)+/gu)) ask(m[0])
    for (const m of text.matchAll(/„([^”]{3,40})”/g)) ask(m[1])
    for (const m of text.matchAll(/\b\p{Lu}\p{Ll}+\p{Lu}[\p{L}\d]+/gu)) ask(m[0])
  }

  const blocks = (list: WebBlock[]) => {
    const { anchors, arts: seen } = inBlocks(list)
    anchors.forEach(hit)
    seen.forEach(art)
    for (const b of list) {
      if ('text' in b) read(b.text)
      if (b.t === 'link') visit(b.url)
      if ((b.t === 'comment' || b.t === 'author') && b.url) visit(b.url)
      if (b.t === 'links') {
        for (const it of b.items) {
          visit(it.url)
          read(it.label)
        }
      }
      if (b.t === 'table') b.rows.flat().forEach(read)
    }
  }

  // start: zgłoszenie
  const m = c.material
  const text = [c.title, c.brief, c.claim]
  if (m.kind === 'post') {
    text.push(m.text, m.author)
    if (m.url) visit(m.url)
    if (m.authorUrl) visit(m.authorUrl)
  } else if (m.kind === 'article') {
    text.push(m.headline, m.lead, m.site)
    visit(m.url)
  } else if (m.kind === 'mail') {
    text.push(m.subject, m.from, m.address)
  } else {
    text.push(m.text, m.sender)
  }
  if (m.image) {
    art(m.image.art)
    text.push(m.image.alt)
    Object.values(m.image.anchors ?? {}).forEach((a) => hit(a as string))
  }
  for (const mail of web.mails) {
    hit(mail.fromAnchor)
    mail.headers?.forEach((h) => hit(h.anchor))
    read(mail.from.name)
    read(mail.from.address)
    blocks(mail.body)
    mail.attachments?.forEach((a) => blocks(a.blocks))
  }
  for (const t of web.threads) {
    if (t.number) ask(t.number)
    read(t.name)
    t.info?.forEach((i) => hit(i.anchor))
    for (const x of t.messages) {
      hit(x.anchor)
      read(x.text)
      if (x.link) visit(x.link.url)
      if (x.image) art(x.image.art)
    }
  }
  text.forEach(read)
  // zapytania: temat sprawy, pary słów z tytułu i tezy, pojedyncze słowa
  const key = [...new Set([...words(c.title), ...words(c.claim)])]
  const more = [...new Set(words(text.join(' ')))]
  ask(c.title)
  for (const w of more) ask(w)
  for (const [i, a] of key.entries()) for (const b of key.slice(i + 1)) ask(`${a} ${b}`)
  for (const w of key) ask(`${w} kamieniec`)
  for (const f of FAVORITES) visit(f.url)
  for (const home of ['www.kamieniec.gov.pl', 'kamieniec24.pl', 'bip.kamieniec.gov.pl', 'www.mpk-kamieniec.pl', 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty']) visit(home)

  while (queue.length) queue.shift()!()

  // metadane plików, które gracz mógł zapisać ze stron
  for (const file of web.savable) if (arts.has(file.art)) Object.values(file.anchors ?? {}).forEach((a) => hit(a as string))
  // kalkulator i SunCalc mają tylko warunek „policz to”: sprawdza je osobny test
  return found
}
