import { isKnownHost, siteOf, type Web } from '../../data/web'
import { REGISTRY_BY_ID, registryAt } from '../../data/web/registries'
import type { RegistryId } from '../../data/web/types'

/** Adresy przechowujemy bez https://, np. 'www.google.com/search?q=powodz'. */
export const NEW_TAB = 'edge://newtab'

const HOST_ALIASES: Record<string, string> = {
  'google.com': 'www.google.com',
  'google.pl': 'www.google.com',
  'www.google.pl': 'www.google.com',
  'kamieniec.gov.pl': 'www.kamieniec.gov.pl',
  'facebook.com': 'www.facebook.com',
  'm.facebook.com': 'www.facebook.com',
  'twitter.com': 'x.com',
  'www.twitter.com': 'x.com',
  'www.x.com': 'x.com',
  'whois.com': 'www.whois.com',
  'archive.org': 'web.archive.org',
  'www.archive.org': 'web.archive.org',
  'www.tineye.com': 'tineye.com',
  'www.dane.gov.pl': 'dane.gov.pl',
  'mpk-kamieniec.pl': 'www.mpk-kamieniec.pl',
  'virustotal.com': 'www.virustotal.com',
  'www.haveibeenpwned.com': 'haveibeenpwned.com',
  'trustpilot.com': 'pl.trustpilot.com',
  'www.trustpilot.com': 'pl.trustpilot.com',
  'ceneo.pl': 'www.ceneo.pl',
  'knf.gov.pl': 'www.knf.gov.pl',
  'gif.gov.pl': 'www.gif.gov.pl',
  'www.ceidg.gov.pl': 'ceidg.gov.pl',
  'www.cert.pl': 'cert.pl',
  'suncalc.org': 'www.suncalc.org',
  'podatki.gov.pl': 'www.podatki.gov.pl',
}

/** Ujednolica adres: bez https://, małe litery w domenie, bez ukośnika na końcu. */
export function canonical(raw: string): string {
  const s = raw.trim().replace(/^https?:\/\//i, '')
  if (s.startsWith('edge://')) return s
  try {
    const u = new URL(`https://${s}`)
    const host = HOST_ALIASES[u.hostname] ?? u.hostname
    if (host === 'maps.google.com' || host === 'maps.google.pl') return 'www.google.com/maps' + u.pathname.replace(/\/+$/, '') + u.search
    return host + u.pathname.replace(/\/+$/, '') + u.search
  } catch {
    return s
  }
}

export const lensUrl = (file: string) => `lens.google.com/search?file=${encodeURIComponent(file)}`

const enc = (q: string) => encodeURIComponent(q.trim()).replace(/%20/g, '+')
const dec = (q: string) => decodeURIComponent(q.replace(/\+/g, ' '))

export const googleSearchUrl = (q: string) => `www.google.com/search?q=${enc(q)}`

export const whoisUrl = (domain: string) => `www.whois.com/whois/${domain.trim().toLowerCase()}`
export const tineyeUrl = (file: string) => `tineye.com/search?file=${encodeURIComponent(file)}`
/** kalendarz kopii adresu w Wayback Machine */
export const waybackUrl = (url: string) => `web.archive.org/web/*/${canonical(url)}`
/** jedna kopia: znacznik czasu w formacie archiwum, np. 20261202081400 */
export const snapshotUrl = (url: string, at: string) => `web.archive.org/web/${at.replace(/\D/g, '').padEnd(14, '0')}/${url}`
export const mapsSearchUrl = (q: string) => `www.google.com/maps/search/${enc(q)}`
export const placeUrl = (id: string, street = false) => `www.google.com/maps/place/${id}${street ? '/streetview' : ''}`
export const registryUrl = (id: RegistryId, q = '') => REGISTRY_BY_ID[id].url + (q.trim() ? `?q=${enc(q)}` : '')
export const qrUrl = (file: string) => `dekoder-qr.pl/wynik?file=${encodeURIComponent(file)}`
export const aiUrl = (file: string) => `wykrywacz-ai.pl/wynik?file=${encodeURIComponent(file)}`
export const daneSearchUrl = (q: string) => `dane.gov.pl/pl/search?q=${enc(q)}`
export const datasetUrl = (id: string) => `dane.gov.pl/pl/dataset/${id}`

/** To, co wpisano w pasku adresu: adres strony albo zapytanie do wyszukiwarki. */
export function resolveInput(raw: string): string | null {
  const s = raw.trim()
  if (!s) return null
  if (s.startsWith('edge://')) return s
  const bare = s.replace(/^https?:\/\//i, '')
  if (!/\s/.test(bare) && /^[\w-]+(\.[\w-]+)*\.[a-z]{2,}([/?#].*)?$/i.test(bare)) return canonical(bare)
  return googleSearchUrl(s)
}

/** Adres do pokazania w pasku adresu. */
export function displayUrl(url: string): string {
  if (url === NEW_TAB) return ''
  if (url.startsWith('edge://')) return url
  try {
    return decodeURI(`https://${url}`).replace(/\+/g, ' ')
  } catch {
    return `https://${url}`
  }
}

export type Route =
  | { kind: 'newtab' }
  | { kind: 'google' }
  | { kind: 'search'; q: string }
  | { kind: 'lens' }
  | { kind: 'lens-results'; file: string }
  | { kind: 'page'; url: string }
  | { kind: 'whois'; domain: string | null }
  /** `at` = znacznik czasu kopii; null = kalendarz kopii; target null = strona główna */
  | { kind: 'wayback'; target: string | null; at: string | null }
  | { kind: 'tineye'; file: string | null }
  | { kind: 'maps'; q: string | null; place: string | null; street: boolean }
  | { kind: 'dane'; q: string | null; dataset: string | null }
  | { kind: 'profile'; url: string }
  | { kind: 'registry'; id: RegistryId; q: string }
  | { kind: 'qr' | 'ai'; file: string | null }
  | { kind: 'suncalc' }
  /** sam obraz otwarty w karcie (menu „Otwórz obraz w nowej karcie”) */
  | { kind: 'image'; url: string }
  /** strona nie istnieje: `known` = serwis jest znany (strona 404 w jego wyglądzie), inaczej błąd DNS */
  | { kind: 'not-found'; host: string; known: boolean }

/** Co pokazać pod adresem. `web` = internet widoczny w tej chwili (ukryta strona sprawy zachowuje się jak nieistniejąca). */
export function route(url: string, web: Web): Route {
  if (url === NEW_TAB || url.startsWith('edge://')) return { kind: 'newtab' }
  const u = new URL(`https://${url}`)
  const parts = u.pathname.split('/').filter(Boolean)
  if (u.hostname === 'www.google.com') {
    if (u.pathname === '/search') return { kind: 'search', q: u.searchParams.get('q') ?? '' }
    if (parts[0] === 'maps') {
      if (parts[1] === 'search' && parts[2]) return { kind: 'maps', q: dec(parts[2]), place: null, street: false }
      if (parts[1] === 'place' && parts[2] && web.placeById(parts[2])) return { kind: 'maps', q: null, place: parts[2], street: parts[3] === 'streetview' }
      return { kind: 'maps', q: null, place: null, street: false }
    }
    return { kind: 'google' }
  }
  if (u.hostname === 'www.whois.com') return { kind: 'whois', domain: parts[0] === 'whois' && parts[1] ? dec(parts[1]) : null }
  if (u.hostname === 'web.archive.org') {
    // web.archive.org/web/*/adres albo web.archive.org/web/20261202081400/adres
    if (parts[0] !== 'web' || parts.length < 3) return { kind: 'wayback', target: null, at: null }
    const target = canonical(dec(parts.slice(2).join('/')) + u.search)
    return { kind: 'wayback', target, at: /^\d{4,14}$/.test(parts[1]) ? parts[1] : null }
  }
  if (u.hostname === 'tineye.com') return { kind: 'tineye', file: u.pathname === '/search' ? u.searchParams.get('file') : null }
  if (u.hostname === 'dane.gov.pl') {
    if (parts[1] === 'dataset' && parts[2] && web.datasetById(parts[2])) return { kind: 'dane', q: null, dataset: parts[2] }
    if (parts[1] === 'search') return { kind: 'dane', q: u.searchParams.get('q') ?? '', dataset: null }
    return { kind: 'dane', q: null, dataset: null }
  }
  if (web.pageAt(url)) return { kind: 'page', url }
  const registry = registryAt(u.hostname + u.pathname.replace(/\/+$/, ''))
  if (registry) return { kind: 'registry', id: registry.id, q: u.searchParams.get('q') ?? '' }
  if (u.hostname === 'dekoder-qr.pl' || u.hostname === 'wykrywacz-ai.pl') {
    return { kind: u.hostname === 'dekoder-qr.pl' ? 'qr' : 'ai', file: u.pathname === '/wynik' ? u.searchParams.get('file') : null }
  }
  if (u.hostname === 'www.suncalc.org') return { kind: 'suncalc' }
  if (web.profileAt(url)) return { kind: 'profile', url }
  if (u.hostname === 'lens.google.com') {
    const file = u.searchParams.get('file')
    return file ? { kind: 'lens-results', file } : { kind: 'lens' }
  }
  if (web.imageAt(url)) return { kind: 'image', url }
  return { kind: 'not-found', host: u.hostname, known: isKnownHost(u.hostname) }
}

/** Tytuł karty i kolor jej ikony. */
export function tabInfo(url: string, web: Web): { title: string; letter: string; color: string } {
  const r = route(url, web)
  switch (r.kind) {
    case 'newtab':
      return { title: 'Nowa karta', letter: '', color: '#0f6cbd' }
    case 'google':
      return { title: 'Google', letter: 'G', color: '#4285f4' }
    case 'search':
      return { title: `${r.q} – Szukaj w Google`, letter: 'G', color: '#4285f4' }
    case 'lens':
    case 'lens-results':
      return { title: 'Google Lens', letter: 'L', color: '#4285f4' }
    case 'page': {
      const site = siteOf(url)
      return { title: web.pageAt(url)!.title, letter: site.name[0], color: site.color }
    }
    case 'whois':
      return { title: r.domain ? `${r.domain} – WHOIS | whois.com` : 'WHOIS – whois.com', letter: 'W', color: '#1d5d90' }
    case 'wayback': {
      const title = r.target ? (r.at ? `${web.archiveFor(r.target)?.snapshots[0]?.title ?? r.target} (Wayback Machine)` : `Wayback Machine – ${r.target}`) : 'Wayback Machine'
      return { title, letter: 'IA', color: '#2c2c2c' }
    }
    case 'tineye':
      return { title: r.file ? `${r.file} – TinEye` : 'TinEye – wyszukiwanie obrazem', letter: 'T', color: '#3a8ebc' }
    case 'maps': {
      const place = r.place ? web.placeById(r.place) : undefined
      return { title: place ? `${place.name} – Mapy Google` : r.q ? `${r.q} – Mapy Google` : 'Mapy Google', letter: 'M', color: '#34a853' }
    }
    case 'dane': {
      const d = r.dataset ? web.datasetById(r.dataset) : undefined
      return { title: d ? `${d.title} – dane.gov.pl` : 'Otwarte dane – dane.gov.pl', letter: 'D', color: '#2b5aa0' }
    }
    case 'profile': {
      const p = web.profileAt(url)!
      return { title: p.platform === 'X' ? `${p.name} (${p.handle}) / X` : `${p.name} | Facebook`, letter: p.platform === 'X' ? 'X' : 'f', color: siteOf(url).color }
    }
    case 'registry': {
      const reg = REGISTRY_BY_ID[r.id]
      return { title: r.q ? `${r.q} – ${reg.site.name}` : reg.site.name, letter: reg.letter, color: reg.site.color }
    }
    case 'qr':
      return { title: 'Dekoder kodów QR', letter: 'Q', color: '#37474f' }
    case 'ai':
      return { title: 'Wykrywacz AI', letter: 'AI', color: '#6a1b9a' }
    case 'suncalc':
      return { title: 'SunCalc – położenie Słońca', letter: '☀', color: '#ef8f00' }
    case 'image': {
      const image = web.imageAt(url)!
      const site = siteOf(url)
      return { title: `${image.file} (${image.meta.width}×${image.meta.height})`, letter: site.name[0], color: site.color }
    }
    case 'not-found': {
      if (!r.known) return { title: r.host, letter: '!', color: '#8a8a8a' }
      const site = siteOf(url)
      return { title: `404 – Nie znaleziono strony | ${site.name}`, letter: site.name[0], color: site.color }
    }
  }
}
