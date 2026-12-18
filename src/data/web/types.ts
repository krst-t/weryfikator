import type { ArtId, Attachment } from '../../game/types'

/**
 * Symulowany internet: wyniki wyszukiwania Google, strony serwisów i wyniki Google Lens.
 * Adresy zapisujemy bez https://, np. 'www.kamieniec.gov.pl/komunikaty/bon'.
 */

/** Wynik w wyszukiwarce Google. */
export type SearchResult = {
  url: string
  title: string
  snippet: string
  /** np. '15 kwi 2019' albo '2 dni temu' */
  date?: string
  /**
   * Początki słów (bez polskich znaków, małymi literami), po których wynik się znajduje,
   * np. 'powod' pasuje do „powódź”, „powodzi”, „powodzią”.
   */
  keywords: string[]
  /** kotwica na wyniku w liście (wycinek samego wyniku może być dowodem) */
  anchor?: string
}

/** Fragment treści strony. `anchor` = niewidoczna kotwica: wycinek tego fragmentu może być dowodem w sprawie (zob. src/game/Anchor.tsx). */
export type WebBlock = { anchor?: string } & (
  | { t: 'h1' | 'h2' | 'p' | 'lead' | 'meta' | 'note'; text: string }
  /** `file` = nazwa, pod którą obraz zapisze się z menu „Zapisz obraz jako…” */
  | { t: 'img'; art: ArtId; file: string; caption?: string }
  /** `url` = profil autora (kliknięcie nazwy otwiera profil) */
  | { t: 'comment'; author: string; text: string; when: string; url?: string }
  /** nagłówek wpisu w serwisie społecznościowym: autor (link do profilu) i podpis, np. „9 godz. · Publiczny” */
  | { t: 'author'; name: string; url?: string; text: string }
  | { t: 'links'; title: string; items: { label: string; url: string; date?: string }[] }
  /**
   * formularz wyłudzający dane: wygląda i działa jak prawdziwy, ale wpisanych danych nigdzie nie wysyła ani nie zapisuje.
   * Gra zapamiętuje tylko, że gracz go wysłał; mówi o tym szefowa dopiero po werdykcie.
   * `thanks` = to, co strona pokazuje po wysłaniu (jak prawdziwa strona oszustów, bez ostrzeżeń).
   */
  | { t: 'form'; title: string; fields: string[]; button: string; thanks?: string }
)

export type WebPage = {
  url: string
  /** tytuł karty */
  title: string
  blocks: WebBlock[]
}

/** Wygląd serwisu (nagłówek, kolory, czcionka), wspólny dla jego podstron. */
export type Site = {
  host: string
  name: string
  color: string
  /** serif = portal informacyjny, sans = urząd, forum, serwis */
  font: 'serif' | 'sans'
  /** podpis pod nazwą, np. „Oficjalny serwis miasta” */
  tagline?: string
  nav?: { label: string; url: string }[]
  /** linki w stopce strony, np. schowana zakładka „O nas” */
  footer?: { label: string; url: string }[]
}

/** Strona, na której Google Lens znalazł ten sam obraz. */
export type LensMatch = {
  url: string
  site: string
  title: string
  /** data publikacji strony */
  date?: string
  anchor?: string
}

/** Wpis w bazie WHOIS (whois.com). `anchors`: kotwice przy polach, których wycinek może być dowodem. */
export type WhoisRecord = {
  /** domena bez www, np. 'kamieniec-info24.pl' */
  domain: string
  registrar: string
  /** daty jak w polskim rejestrze: '12.12.2026' */
  created: string
  updated: string
  expires: string
  /** abonent; dla osób prywatnych rejestr pokazuje tylko informację, że dane są ukryte */
  registrant: string
  nameservers: string[]
  anchors?: Partial<Record<'created' | 'registrant', string>>
}

/** Kopia strony w Wayback Machine. `at`: '2026-12-02 08:14'. */
export type Snapshot = { at: string; title: string; blocks: WebBlock[] }

/** Adres zapisany w Wayback Machine. `anchor` = kotwica przy podsumowaniu („Zapisano 1 raz…”). */
export type ArchivedUrl = { url: string; snapshots: Snapshot[]; anchor?: string }

/** Wynik TinEye: strona z tym samym obrazem i data, kiedy TinEye znalazł go tam pierwszy raz. */
export type TinEyeMatch = {
  url: string
  site: string
  title: string
  /** '15.04.2019' */
  firstSeen: string
  /** rozmiar obrazu na tej stronie, np. '4032 × 3024' */
  size: string
  anchor?: string
}

/** Profil w serwisie społecznościowym (Facebook, X) z informacjami o koncie. */
export type Profile = {
  url: string
  platform: 'Facebook' | 'X'
  name: string
  handle?: string
  /** pierwsza litera albo inicjały; brak = konto bez zdjęcia profilowego */
  avatar?: string
  bio?: string
  /** kotwica na opisie profilu */
  bioAnchor?: string
  /** np. 'Dołączył(a): listopad 2026' itd. */
  facts: string[]
  stats: { label: string; value: string }[]
  /** „Informacje o profilu” / „Przejrzystość”: historia konta */
  about: { text: string; anchor?: string }[]
  posts: { text: string; when: string; stats?: string; anchor?: string }[]
}

/** Miejsce w Mapach Google. Współrzędne x, y: procent szerokości i wysokości mapy miasta. */
export type Place = {
  id: string
  name: string
  kind: string
  address: string
  x: number
  y: number
  keywords: string[]
  description?: string
  /** kotwica na karcie miejsca (nazwa, adres, opis) */
  anchor?: string
  /** Street View: ilustracja i data zdjęcia; `anchor` = kotwica na całym widoku ulicy */
  street?: { art: ArtId; date: string; anchor?: string }
}

/** Zbiór danych w portalu dane.gov.pl. */
export type Dataset = {
  id: string
  title: string
  publisher: string
  /** '17.12.2026' */
  updated: string
  description: string
  keywords: string[]
  columns: string[]
  rows: string[][]
  note?: string
  /** kotwice przy wierszach tabeli: indeks wiersza → id kotwicy */
  anchors?: Record<number, string>
}

/**
 * Narzędzie z komunikatem o braku wyników. Inne narzędzia dochodzą razem ze sprawami, które ich potrzebują.
 * google, dane: „Brak wyników dla: …” po zapytaniu; wayback: „nie ma kopii tego adresu”; strona: strona 404 pod adresem.
 */
export type AbsenceTool = 'google' | 'dane' | 'wayback' | 'strona'

/**
 * Kotwica „brak”. W wyszukiwarkach (google, dane): gdy zapytanie pasuje do `keywords` (jak wynik wyszukiwania:
 * początki słów po `fold`), a narzędzie nie ma wyników, komunikat o braku wyników jest tą kotwicą.
 * Przy adresach (wayback, strona): komunikat o braku pod tym `url` (z www i bez www to ten sam adres).
 */
export type Absence =
  | { anchor: string; tool: 'google' | 'dane'; keywords: string[] }
  | { anchor: string; tool: 'wayback' | 'strona'; url: string }

/** Wszystko, co dana sprawa (albo tło miasta) dodaje do internetu. */
export type WebContent = {
  sites?: Site[]
  results?: SearchResult[]
  pages?: WebPage[]
  /** wyniki Google Lens; klucz = ilustracja (ten sam obraz pod różnymi nazwami plików) */
  lens?: Partial<Record<ArtId, LensMatch[]>>
  /** wyniki TinEye; klucz jak w `lens` */
  tineye?: Partial<Record<ArtId, TinEyeMatch[]>>
  whois?: WhoisRecord[]
  archive?: ArchivedUrl[]
  profiles?: Profile[]
  places?: Place[]
  datasets?: Dataset[]
  /** kotwice „brak” przy komunikatach o braku wyników */
  absences?: Absence[]
  /** pliki obrazów ze stron z metadanymi (EXIF), np. oryginał zdjęcia w artykule; reszta obrazów z sieci jest bez metadanych */
  images?: Attachment[]
}
