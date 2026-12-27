import { CASE_BY_ID, CASES } from '../cases'
import type { ArtId, Attachment } from '../../game/types'
import { bilety } from './bilety'
import { bon } from './bon'
import { burmistrz } from './burmistrz'
import { dzik } from './dzik'
import { paczka } from './paczka'
import { bank } from './bank'
import { faktura } from './faktura'
import { wyciek } from './wyciek'
import { blik } from './blik'
import { parking } from './qr'
import { praca } from './praca'
import { kamerka } from './kamerka'
import { siec3g } from './siec3g'
import { alert } from './alert'
import { pracownia } from './pracownia'
import { techokazja } from './techokazja'
import { szprycha } from './szprycha'
import { inwestycja } from './inwestycja'
import { sluchawki } from './sluchawki'
import { gotowka } from './gotowka'
import { paragon } from './paragon'
import { glikostop } from './glikostop'
import { pasy } from './pasy'
import { czekolada } from './czekolada'
import { woda } from './woda'
import { lek } from './lek'
import { zorza } from './zorza'
import { klip } from './klip'
import { bezrobocie } from './bezrobocie'
import { osrodek } from './osrodek'
import { czolgi } from './czolgi'
import { nalot } from './nalot'
import { posel } from './posel'
import { kon } from './kon'
import { dym } from './dym'
import { bomba } from './bomba'
import { glosowka } from './glosowka'
import { kawalerka } from './kawalerka'
import { koszyk } from './koszyk'
import { matura } from './matura'
import { meteoryt } from './meteoryt'
import { ptaki } from './ptaki'
import { wybory } from './wybory'
import { zbiorka } from './zbiorka'
import { bus } from './bus'
import { kino } from './kino'
import { piec } from './piec'
import { sciezka } from './sciezka'
import { lawka } from './lawka'
import { puma } from './puma'
import { ratusz } from './ratusz'
import { zaginiona } from './zaginiona'
import { grill } from './grill'
import { lekcje } from './lekcje'
import { city } from './city'
import { office } from './office'
import { common } from './common'
import { filler } from './filler'
import { koty } from './koty'
import { powodz } from './powodz'
import { REGISTRIES, REGISTRY_RESULTS } from './registries'
import type { AbsenceTool, ArchivedUrl, Dataset, LensMatch, Mail, Place, Profile, RegistryId, RegistryRecord, SearchResult, Site, Thread, TinEyeMatch, WebBlock, WebContent, WebPage, WhoisRecord } from './types'

/**
 * Symulowany internet ma trzy warstwy (PLAN_SPRAWY.md, sekcja 2):
 * 1. tło miasta (BACKGROUND), zawsze widoczne;
 * 2. treść sprawy w toku i spraw z jej `related` (CASE_WEB), pozostałe sprawy są ukryte;
 * 3. wyniki-wypełniacze (filler.ts), zawsze widoczne, bez kotwic i bez stron.
 * Gdy dwie warstwy mają stronę (profil, wpis WHOIS, kopię w archiwum…) pod tym samym adresem,
 * wygrywa późniejsza: sprawa może podmienić stronę tła na wersję ze swoją treścią.
 */
export const BACKGROUND: WebContent[] = [
  // strony rejestrów (bez Facebooka, którego wygląd opisuje common.ts) i ich wyniki w Google
  { sites: REGISTRIES.filter((r) => r.site.host !== 'www.facebook.com').map((r) => r.site), results: REGISTRY_RESULTS },
  common,
  city,
  office,
]
export const FILLER: WebContent = filler

/** Treść internetu każdej sprawy (klucz = id sprawy z src/data/cases/). */
export const CASE_WEB: Record<string, WebContent> = {
  'powodz-kamieniec': powodz,
  'bon-energetyczny': bon,
  'bilety-podwyzka': bilety,
  'koty-w-tramwajach': koty,
  'jutro-bez-lekcji': lekcje,
  'burmistrz-zrzut': burmistrz,
  'zakaz-grillowania': grill,
  'puma-pod-miastem': puma,
  'zaginiona-nastolatka': zaginiona,
  'oplata-za-lawke': lawka,
  'ratusz-rozowy': ratusz,
  'dzik-w-galerii': dzik,
  'sciezka-rowerowa': sciezka,
  'bialy-bus': bus,
  'kino-wisla': kino,
  'bomba-na-budowie': bomba,
  'doplata-do-pieca': piec,
  'bony-koszyk': koszyk,
  'zbiorka-operacja': zbiorka,
  'kawalerka-1100': kawalerka,
  'ptaki-5g': ptaki,
  'glosowka-pielegniarki': glosowka,
  'wybory-dwa-dni': wybory,
  'matura-matematyka': matura,
  meteoryt,
  'doplata-do-paczki': paczka,
  'bank-cyrylica': bank,
  'faktura-za-krzesla': faktura,
  'twoje-dane-wyciekly': wyciek,
  'nowy-numer-corki': blik,
  'kod-qr-parkometr': parking,
  'praca-za-lajki': praca,
  'nagranie-z-kamerki': kamerka,
  'wylaczenie-3g': siec3g,
  'alert-rcb': alert,
  'rodzinna-pracownia': pracownia,
  'sklep-techokazja': techokazja,
  'sklep-szprycha': szprycha,
  'prezenter-inwestycja': inwestycja,
  'sluchawki-minus-70': sluchawki,
  'zakaz-gotowki': gotowka,
  'paragon-grozy': paragon,
  'glikostop-krople': glikostop,
  'pasy-60-procent': pasy,
  'czekolada-odchudza': czekolada,
  'woda-coli': woda,
  'lek-presolan': lek,
  'zorza-nad-kamiencem': zorza,
  'emeryci-klip': klip,
  'wykres-bezrobocie': bezrobocie,
  'osrodek-300-procent': osrodek,
  'czolgi-na-granice': czolgi,
  'nalot-z-telefonu': nalot,
  'posel-strazacy': posel,
  'kon-z-chleba': kon,
  'dym-nad-fabryka': dym,
}

/** Cała treść, także ukryta: do wyglądu serwisów i rozpoznawania znanych adresów. */
const ALL: WebContent[] = [...BACKGROUND, FILLER, ...Object.values(CASE_WEB)]

const SITES: Record<string, Site> = Object.fromEntries(ALL.flatMap((c) => c.sites ?? []).map((s) => [s.host, s]))

export const hostOf = (url: string) => url.split(/[/?#]/)[0]

/** Wygląd serwisu. Znamy go także dla serwisów ukrytych spraw, żeby strona 404 wyglądała jak serwis. */
export const siteOf = (url: string): Site => {
  const host = hostOf(url)
  return SITES[host] ?? { host, name: host.replace(/^www\./, ''), color: '#5f6368', font: 'sans' }
}

/**
 * Hosty, które istnieją w świecie gry: mają serwis albo występują w adresie jakiegokolwiek wyniku
 * lub strony, także ukrytej. Pod takim hostem brakująca strona to 404, a nie błąd DNS.
 */
const KNOWN_HOSTS = new Set<string>([
  ...Object.keys(SITES),
  ...ALL.flatMap((c) => [
    ...(c.results ?? []).map((r) => r.url),
    ...(c.pages ?? []).map((p) => p.url),
    ...(c.profiles ?? []).map((p) => p.url),
    ...(c.archive ?? []).map((a) => a.url),
  ]).map(hostOf),
])
export const isKnownHost = (host: string) => KNOWN_HOSTS.has(host)

/** Adresy wszystkich stron, także ukrytych spraw. */
const ALL_PAGES = new Set(ALL.flatMap((c) => [...(c.pages ?? []), ...(c.profiles ?? [])].map((p) => p.url)))

/** Strona istnieje w którejś warstwie, ale nie w widocznym internecie (link do niej znika z list linków). */
export const isHiddenPage = (url: string, web: Web) => ALL_PAGES.has(url) && !web.pageAt(url) && !web.profileAt(url)

/** Zdjęcia ze zgłoszeń i pliki ze stron, które mają własne metadane (EXIF). */
const CASE_IMAGES: Attachment[] = [...CASES.flatMap((c) => c.material.image ?? []), ...ALL.flatMap((c) => c.images ?? [])]

/**
 * Obraz ze strony w formie pliku do zapisania: zdjęcie ze zgłoszenia albo plik opisany w `images` ma swoje
 * metadane (EXIF), a zwykłe zdjęcie z sieci jest bez nich.
 */
export function webImage(file: string, art: ArtId, alt: string): Attachment {
  const fromCase = CASE_IMAGES.find((a) => a.file === file)
  return fromCase ?? { file, art, alt, meta: { width: 1200, height: 750, bytes: 214_016 } }
}

/** Adres samego obrazu z danej strony (menu „Otwórz obraz w nowej karcie”). */
export const imageUrl = (pageUrl: string, file: string) => `${hostOf(pageUrl)}/obrazy/${file}`

/**
 * Domena, którą sprawdza WHOIS: bez www i subdomen, np. 'forum.kamieniec.info' → 'kamieniec.info',
 * ale 'www.kamieniec.gov.pl' → 'kamieniec.gov.pl' (polskie domeny funkcjonalne mają trzy człony).
 */
export function registrableDomain(input: string): string {
  let host = hostOf(input.trim().toLowerCase().replace(/^https?:\/\//, ''))
  try {
    // nazwa z literami spoza łacinki ma w rejestrach postać xn--…
    host = new URL(`https://${host}`).hostname
  } catch {
    // niepełna nazwa: szukamy tego, co wpisano
  }
  const parts = host.split('.').filter(Boolean)
  const functional = parts.length >= 3 && parts.at(-1) === 'pl' && ['gov', 'com', 'org', 'net', 'edu', 'info'].includes(parts.at(-2)!)
  return parts.slice(functional ? -3 : -2).join('.')
}

/** małe litery, bez polskich znaków: „Powódź” → „powodz” */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const queryWords = (query: string) =>
  fold(query)
    .split(/[^\p{L}\p{N},]+/u)
    .filter((w) => w.length >= 3 || /\d/.test(w))

const scoreOf = (words: string[], keywords: string[]) => words.filter((w) => keywords.some((k) => w.startsWith(k))).length

/**
 * Wyszukiwarka: słowo zapytania pasuje do słowa kluczowego, gdy się od niego zaczyna
 * („powodzi” → 'powod'). Przy krótkim zapytaniu wynik musi pasować do wszystkich słów, które
 * w ogóle coś znajdują; przy dłuższym wystarczy o jedno mniej, ale co najmniej połowa.
 */
export function rank<T extends { keywords: string[] }>(query: string, items: T[]): T[] {
  const words = queryWords(query)
  if (!words.length) return []
  const scored = items.map((r) => ({ r, score: scoreOf(words, r.keywords) }))
  const top = Math.max(0, ...scored.map((x) => x.score))
  const need = Math.max(1, Math.ceil(words.length / 2), words.length <= 2 ? top : top - 1)
  return scored
    .filter((x) => x.score >= need)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.r)
}

/** Czy zapytanie pasuje do słów kluczowych (tak jak wynik w wyszukiwarce, który pasuje do wszystkich słów). */
export const queryMatches = (query: string, keywords: string[]) => rank(query, [{ keywords }]).length > 0

/**
 * Słowa zapytania do rejestru: bez https:// i www, a numery (telefon, NIP, konto) sklejone w całość,
 * więc „526 10 40 567” i „5261040567” to to samo.
 */
export function registryWords(q: string): string[] {
  const s = q.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '')
  const digits = s.replace(/[\s-]/g, '').replace(/^(\+48|pl)(?=\d{9})/i, '')
  if (/^\+?\d{6,}$/.test(digits)) return [digits]
  return fold(s)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length >= 2)
}

const registryMatch = (q: string, keys: string[]) => {
  const words = registryWords(q)
  return words.length > 0 && words.every((w) => keys.some((k) => w.startsWith(k)))
}

/** „Procent” wykrywacza AI dla zwykłych obrazów: stały dla obrazu, ale bez związku z prawdą, bo automat zgaduje. */
const guessScore = (art: string) => 18 + ([...art].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 997, 7) % 47)

type VideoBlock = Extract<WebBlock, { t: 'video' }>
/** Nazwa pliku klatki zapisanej z nagrania. */
export const frameFile = (file: string, i: number) => `${file}_klatka_${i + 1}.jpg`
export const frameImage = (v: VideoBlock, i: number): Attachment => ({
  file: frameFile(v.file, i),
  art: v.frames[i].art,
  alt: `Klatka z nagrania „${v.title}”`,
  meta: { width: 1280, height: 800, bytes: 188_000 + i * 7_310 },
})

/** ile wypełniaczy najwyżej dokładamy do jednego zapytania */
const MAX_FILLER = 4

/** Internet widoczny w danej chwili: wszystkie wyszukiwarki i strony działają tylko na nim. */
export type Web = {
  /** sprawy, których treść jest widoczna */
  caseIds: string[]
  /** wyniki Google z tła i spraw, bez wypełniaczy */
  search: (query: string) => SearchResult[]
  /** nieprzydatne wyniki-wypełniacze pasujące choć do jednego słowa zapytania */
  fillerFor: (query: string) => SearchResult[]
  pageAt: (url: string) => WebPage | undefined
  imageAt: (url: string) => Attachment | undefined
  /** obraz o danej nazwie pliku (zdjęcie ze zgłoszenia albo obraz ze strony); tak Lens rozpoznaje zapisane pliki */
  imageByFile: (file: string) => Attachment | undefined
  /** Google Lens i TinEye rozpoznają obraz po treści, nie po nazwie pliku */
  lensMatches: (art: ArtId) => LensMatch[]
  tineyeMatches: (art: ArtId) => TinEyeMatch[]
  whoisFor: (domain: string) => WhoisRecord | undefined
  /** adres w archiwum; z www i bez www to ten sam adres */
  archiveFor: (url: string) => ArchivedUrl | undefined
  profileAt: (url: string) => Profile | undefined
  placeById: (id: string) => Place | undefined
  datasetById: (id: string) => Dataset | undefined
  /** wyszukiwarka Map Google i portalu dane.gov.pl działa jak Google: po początkach słów */
  searchPlaces: (query: string) => Place[]
  searchDatasets: (query: string) => Dataset[]
  allPlaces: () => Place[]
  /** wpisy rejestru pasujące do zapytania (każde słowo zapytania zaczyna się od któregoś z `keys`) */
  recordsFor: (registry: RegistryId, query: string) => RegistryRecord[]
  /** poczta redakcji i rozmowy z telefonów czytelników: sprawa w toku i tło, od najnowszych */
  mails: Mail[]
  threads: Thread[]
  /** wynik wykrywacza AI; dla obrazów bez opisu stały, przypadkowo wyglądający procent */
  aiFor: (art: ArtId) => { score: number; anchor?: string }
  qrFor: (art: ArtId) => { text: string; anchor?: string } | undefined
  /** kotwica wyniku na wyświetlaczu Kalkulatora */
  calcAnchor: (value: number) => string | undefined
  /** kotwica wyniku SunCalc dla daty 'RRRR-MM-DD' i godziny (ułamkowo) */
  sunAnchor: (date: string, hour: number) => string | undefined
  /** pliki, które można zapisać ze stron, nagrań, maili i rozmów */
  savable: Attachment[]
  /** kotwice wyników, które gracz sam wylicza (Kalkulator) albo ustawia (SunCalc) */
  handmade: string[]
  /** kotwica komunikatu o braku wyników w danym narzędziu dla zapytania albo adresu (undefined = zwykły komunikat) */
  absenceFor: (tool: AbsenceTool, query: string) => string | undefined
  /** kotwica komunikatu „TinEye nie znalazł tego obrazu” */
  imageAbsence: (art: ArtId) => string | undefined
}

/** Lista bez powtórzeń: element o tym samym kluczu z późniejszej warstwy zastępuje wcześniejszy. */
function layered<T>(lists: T[][], key: (x: T) => string): T[] {
  const map = new Map<string, T>()
  for (const x of lists.flat()) {
    map.delete(key(x))
    map.set(key(x), x)
  }
  return [...map.values()]
}

const bare = (u: string) => u.replace(/^www\./, '').replace(/\/+$/, '')

/** Buduje internet z podanych warstw (tło, wypełniacze, sprawy). */
export function buildWeb(caseIds: string[], content: WebContent[]): Web {
  const pick = <T,>(f: (c: WebContent) => T[] | undefined) => content.map((c) => f(c) ?? [])
  const fillerResults = FILLER.results ?? []
  const results = layered(pick((c) => (c === FILLER ? [] : c.results)), (r) => r.url)
  const pages = new Map(layered(pick((c) => c.pages), (p) => p.url).map((p) => [p.url, p]))
  const whois = new Map(layered(pick((c) => c.whois), (w) => w.domain).map((w) => [w.domain, w]))
  const archive = layered(pick((c) => c.archive), (a) => bare(a.url))
  // nazwy kont w adresach nie zależą od wielkości liter (x.com/UM_Kamieniec = x.com/um_kamieniec)
  const profiles = new Map(layered(pick((c) => c.profiles), (p) => p.url.toLowerCase()).map((p) => [p.url.toLowerCase(), p]))
  const places = layered(pick((c) => c.places), (p) => p.id)
  const datasets = layered(pick((c) => c.datasets), (d) => d.id)
  const absences = content.flatMap((c) => c.absences ?? [])
  /** wyniki z kilku warstw dla tego samego obrazu łączą się w jedną listę */
  function byArt<T>(f: (c: WebContent) => Partial<Record<ArtId, T[]>> | undefined) {
    const out: Partial<Record<ArtId, T[]>> = {}
    for (const c of content) for (const [art, list] of Object.entries(f(c) ?? {}) as [ArtId, T[]][]) out[art] = [...(out[art] ?? []), ...list]
    return out
  }
  const lens = byArt((c) => c.lens)
  const tineye = byArt((c) => c.tineye)
  const images = new Map<string, Attachment>(
    [...pages.values(), ...archive.flatMap((a) => a.snapshots.map((s) => ({ url: a.url, blocks: s.blocks })))].flatMap((p) =>
      p.blocks.flatMap((b): (readonly [string, Attachment])[] =>
        b.t === 'img'
          ? [[imageUrl(p.url, b.file), webImage(b.file, b.art, b.caption ?? '')]]
          : b.t === 'video'
            ? b.frames.map((_, i) => [imageUrl(p.url, frameFile(b.file, i)), frameImage(b, i)] as const)
            : [],
      ),
    ),
  )
  const records = content.flatMap((c) => c.records ?? [])
  const mails = [...content].reverse().flatMap((c) => c.mails ?? [])
  const threads = [...content].reverse().flatMap((c) => c.threads ?? [])
  const threadImages: Attachment[] = threads.flatMap((t) => t.messages.flatMap((m) => (m.image ? [webImage(m.image.file, m.image.art, '')] : [])))
  const mailImages: Attachment[] = mails.flatMap((m) =>
    [...m.body, ...(m.attachments ?? []).flatMap((a) => a.blocks)].flatMap((b) => (b.t === 'img' ? [webImage(b.file, b.art, b.caption ?? '')] : [])),
  )

  return {
    caseIds,
    search(q) {
      const found = rank(q, results)
      if (found.length) return found
      // wklejony tytuł strony: większość jego słów nie musi być słowami kluczowymi
      const words = queryWords(q)
      const inTitle = (r: SearchResult) => new Set(queryWords(r.title))
      return words.length < 4 ? [] : results.filter((r) => words.filter((w) => inTitle(r).has(w)).length >= words.length * 0.75)
    },
    fillerFor(q) {
      const words = queryWords(q)
      return fillerResults
        .map((r) => ({ r, score: scoreOf(words, r.keywords) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_FILLER)
        .map((x) => x.r)
    },
    pageAt: (url) => pages.get(url),
    imageAt: (url) => images.get(url),
    imageByFile: (file) => CASE_IMAGES.find((a) => a.file === file) ?? [...images.values(), ...threadImages, ...mailImages].find((a) => a.file === file),
    lensMatches: (art) => lens[art] ?? [],
    tineyeMatches: (art) => tineye[art] ?? [],
    whoisFor: (domain) => whois.get(registrableDomain(domain)),
    archiveFor: (url) => archive.find((a) => bare(a.url) === bare(url)),
    profileAt: (url) => profiles.get(url.toLowerCase()),
    placeById: (id) => places.find((p) => p.id === id),
    datasetById: (id) => datasets.find((d) => d.id === id),
    searchPlaces: (q) => rank(q, places),
    searchDatasets: (q) => (q.trim() ? rank(q, datasets) : datasets),
    allPlaces: () => places,
    absenceFor: (tool, q) =>
      absences.find((a) => a.tool === tool && ('url' in a
            ? bare(a.url) === bare(q)
            : 'keywords' in a &&
              // rejestry dopasowują każde słowo zapytania, a wyszukiwarki działają jak Google
              (a.tool === 'google' || a.tool === 'dane' ? queryMatches(q, a.keywords) : registryMatch(q, a.keywords))))?.anchor,
    imageAbsence: (art) => absences.find((a) => a.tool === 'tineye' && 'art' in a && a.art === art)?.anchor,
    recordsFor(registry, q) {
      const words = registryWords(q)
      if (!words.length) return []
      return records.filter((r) => r.registry === registry && registryMatch(q, r.keys))
    },
    mails,
    threads,
    savable: [...images.values(), ...threadImages, ...mailImages],
    handmade: content.flatMap((c) => [...(c.calc ?? []), ...(c.sun ?? [])].map((x) => x.anchor)),
    aiFor: (art) => content.map((c) => c.ai?.[art]).findLast((x) => x) ?? { score: guessScore(art) },
    qrFor: (art) => content.map((c) => c.qr?.[art]).findLast((x) => x),
    calcAnchor: (value) => content.flatMap((c) => c.calc ?? []).find((c) => Math.abs(c.value - value) <= c.tolerance)?.anchor,
    sunAnchor: (date, hour) => content.flatMap((c) => c.sun ?? []).find((s) => s.date === date && hour >= s.from && hour <= s.to)?.anchor,
  }
}

/** Sprawy, których treść widać przy danej sprawie w toku: ona sama i te, do których nawiązuje. */
export function visibleCases(caseId: string | null): string[] {
  if (!caseId) return []
  return [caseId, ...(CASE_BY_ID[caseId]?.related ?? [])].filter((id, i, all) => all.indexOf(id) === i)
}

const cache = new Map<string, Web>()

/** Widoczny internet dla zestawu spraw (zapamiętany, żeby nie budować go przy każdym renderze). */
export function webFor(caseIds: string[]): Web {
  const key = caseIds.join(',')
  let web = cache.get(key)
  if (!web) {
    web = buildWeb(caseIds, [...BACKGROUND, FILLER, ...caseIds.flatMap((id) => CASE_WEB[id] ?? [])])
    cache.set(key, web)
  }
  return web
}

/** Internet przy danej sprawie w toku (null = przed pierwszą sprawą albo po końcu zmiany: samo tło i wypełniacze). */
export const webForCase = (caseId: string | null): Web => webFor(visibleCases(caseId))
