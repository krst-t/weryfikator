import { CASES } from '../cases'
import type { ArtId, Attachment } from '../../game/types'
import { bilety } from './bilety'
import { bon } from './bon'
import { city } from './city'
import { common } from './common'
import { koty } from './koty'
import { powodz } from './powodz'
import type { ArchivedUrl, Dataset, LensMatch, Place, Profile, SearchResult, Site, TinEyeMatch, WebContent, WebPage, WhoisRecord } from './types'

const CONTENT: WebContent[] = [common, city, powodz, bon, bilety, koty]

const SITES: Record<string, Site> = Object.fromEntries(CONTENT.flatMap((c) => c.sites ?? []).map((s) => [s.host, s]))
const PAGES: Record<string, WebPage> = Object.fromEntries(CONTENT.flatMap((c) => c.pages ?? []).map((p) => [p.url, p]))
const RESULTS: SearchResult[] = CONTENT.flatMap((c) => c.results ?? [])
/** wyniki z kilku plików dla tego samego obrazu łączą się w jedną listę */
function byArt<T>(pick: (c: WebContent) => Partial<Record<ArtId, T[]>> | undefined) {
  const out: Partial<Record<ArtId, T[]>> = {}
  for (const c of CONTENT) for (const [art, list] of Object.entries(pick(c) ?? {}) as [ArtId, T[]][]) out[art] = [...(out[art] ?? []), ...list]
  return out
}
const LENS = byArt((c) => c.lens)
const TINEYE = byArt((c) => c.tineye)
const WHOIS: Record<string, WhoisRecord> = Object.fromEntries(CONTENT.flatMap((c) => c.whois ?? []).map((w) => [w.domain, w]))
const ARCHIVE: ArchivedUrl[] = CONTENT.flatMap((c) => c.archive ?? [])
const PROFILES: Record<string, Profile> = Object.fromEntries(CONTENT.flatMap((c) => c.profiles ?? []).map((p) => [p.url, p]))
const PLACES: Place[] = CONTENT.flatMap((c) => c.places ?? [])
const DATASETS: Dataset[] = CONTENT.flatMap((c) => c.datasets ?? [])

/**
 * Obraz ze strony w formie pliku do zapisania: jeśli to zdjęcie ze zgłoszenia, ma jego metadane (EXIF),
 * a zwykłe zdjęcie z sieci jest bez nich.
 */
export function webImage(file: string, art: ArtId, alt: string): Attachment {
  const fromCase = CASES.flatMap((c) => c.material.image ?? []).find((a) => a.file === file)
  return fromCase ?? { file, art, alt, meta: { width: 1200, height: 750, bytes: 214_016 } }
}

export const hostOf = (url: string) => url.split(/[/?#]/)[0]

export const siteOf = (url: string): Site => {
  const host = hostOf(url)
  return SITES[host] ?? { host, name: host.replace(/^www\./, ''), color: '#5f6368', font: 'sans' }
}

export const pageAt = (url: string): WebPage | undefined => PAGES[url]

/** Adres samego obrazu z danej strony (menu „Otwórz obraz w nowej karcie”). */
export const imageUrl = (pageUrl: string, file: string) => `${hostOf(pageUrl)}/obrazy/${file}`

const IMAGES: Record<string, Attachment> = Object.fromEntries(
  [...Object.values(PAGES), ...ARCHIVE.flatMap((a) => a.snapshots.map((s) => ({ url: a.url, blocks: s.blocks })))].flatMap((p) =>
    p.blocks.flatMap((b) => (b.t === 'img' ? [[imageUrl(p.url, b.file), webImage(b.file, b.art, b.caption ?? '')]] : [])),
  ),
)
export const imageAt = (url: string): Attachment | undefined => IMAGES[url]

/** Obraz o danej nazwie pliku (zdjęcie ze zgłoszenia albo obraz ze strony); tak Lens rozpoznaje zapisane pliki. */
export const imageByFile = (file: string): Attachment | undefined =>
  CASES.flatMap((c) => c.material.image ?? []).find((a) => a.file === file) ?? Object.values(IMAGES).find((a) => a.file === file)

/** Google Lens i TinEye rozpoznają obraz po treści, nie po nazwie pliku. */
export const lensMatches = (art: ArtId): LensMatch[] => LENS[art] ?? []
export const tineyeMatches = (art: ArtId): TinEyeMatch[] => TINEYE[art] ?? []

/**
 * Domena, którą sprawdza WHOIS: bez www i subdomen, np. 'forum.kamieniec.info' → 'kamieniec.info',
 * ale 'www.kamieniec.gov.pl' → 'kamieniec.gov.pl' (polskie domeny funkcjonalne mają trzy człony).
 */
export function registrableDomain(input: string): string {
  const host = hostOf(input.trim().toLowerCase().replace(/^https?:\/\//, ''))
  const parts = host.split('.').filter(Boolean)
  const functional = parts.length >= 3 && parts.at(-1) === 'pl' && ['gov', 'com', 'org', 'net', 'edu', 'info'].includes(parts.at(-2)!)
  return parts.slice(functional ? -3 : -2).join('.')
}
export const whoisFor = (domain: string): WhoisRecord | undefined => WHOIS[registrableDomain(domain)]

/** Adres w archiwum; z www i bez www to ten sam adres. */
export function archiveFor(url: string): ArchivedUrl | undefined {
  const bare = (u: string) => u.replace(/^www\./, '').replace(/\/+$/, '')
  return ARCHIVE.find((a) => bare(a.url) === bare(url))
}

export const profileAt = (url: string): Profile | undefined => PROFILES[url]

export const placeById = (id: string): Place | undefined => PLACES.find((p) => p.id === id)
export const datasetById = (id: string): Dataset | undefined => DATASETS.find((d) => d.id === id)

/** małe litery, bez polskich znaków: „Powódź” → „powodz” */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

/**
 * Wyszukiwarka: słowo zapytania pasuje do słowa kluczowego, gdy się od niego zaczyna
 * („powodzi” → 'powod'). Przy krótkim zapytaniu wynik musi pasować do wszystkich słów, które
 * w ogóle coś znajdują; przy dłuższym wystarczy o jedno mniej, ale co najmniej połowa.
 */
export function search(query: string): SearchResult[] {
  return rank(query, RESULTS)
}

const queryWords = (query: string) =>
  fold(query)
    .split(/[^\p{L}\p{N},]+/u)
    .filter((w) => w.length >= 3 || /\d/.test(w))

function rank<T extends { keywords: string[] }>(query: string, items: T[]): T[] {
  const words = queryWords(query)
  if (!words.length) return []
  const scored = items.map((r) => ({ r, score: words.filter((w) => r.keywords.some((k) => w.startsWith(k))).length }))
  const top = Math.max(0, ...scored.map((x) => x.score))
  const need = Math.max(1, Math.ceil(words.length / 2), words.length <= 2 ? top : top - 1)
  return scored
    .filter((x) => x.score >= need)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.r)
}

/** Wyszukiwarka Map Google i portalu dane.gov.pl działa jak Google: po początkach słów. */
export const searchPlaces = (query: string): Place[] => rank(query, PLACES)
export const searchDatasets = (query: string): Dataset[] => (query.trim() ? rank(query, DATASETS) : DATASETS)
export const allPlaces = () => PLACES
