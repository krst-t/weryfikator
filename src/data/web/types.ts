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
  /** link w treści maila albo strony; `text` to to, co widać, `url` to prawdziwy adres */
  | { t: 'link'; text: string; url: string; button?: boolean }
  /** tabela; kotwice wierszy: indeks wiersza → kotwica */
  | { t: 'table'; columns?: string[]; rows: string[][]; anchors?: Record<number, string> }
  /** średnia ocen z gwiazdkami */
  | { t: 'rating'; score: number; text: string }
  | { t: 'review'; author: string; info?: string; stars: number; when: string; text: string; reply?: string }
  /** wykres: słupki albo linia; `from` = wartość, od której zaczyna się oś */
  | { t: 'chart'; title: string; kind: 'bars' | 'line'; unit: string; from?: number; points: { label: string; value: number }[] }
  /** nagranie z podglądem klatek; klatkę można zatrzymać i zapisać jako obraz */
  | { t: 'video'; title: string; file: string; seconds: number; frames: VideoFrame[] }
)

/** Klatka nagrania widoczna od sekundy `at`. `say` = napisy, `anchor` = kotwica napisów tej klatki. */
export type VideoFrame = { at: number; art: ArtId; say?: string; anchor?: string }

export type WebPage = {
  url: string
  /** kotwica na pasku adresu Edge, gdy ta strona jest otwarta */
  addressAnchor?: string
  /** kotwica na okienku informacji o połączeniu (klik w kłódkę) */
  lockAnchor?: string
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
  /** miniatura, gdy na tej stronie jest inna wersja obrazu (np. przed przeróbką) */
  art?: ArtId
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
  /** miejsce poza Kamieńcem: ma kartę i opinie, ale nie ma pinezki na planie miasta */
  outside?: boolean
  keywords: string[]
  description?: string
  reviews?: { author: string; stars: number; when: string; text: string; anchor?: string }[]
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
export type AbsenceTool = 'google' | 'dane' | 'wayback' | 'strona' | 'tineye' | RegistryId

/**
 * Kotwica „brak”. W wyszukiwarkach (google, dane): gdy zapytanie pasuje do `keywords` (jak wynik wyszukiwania:
 * początki słów po `fold`), a narzędzie nie ma wyników, komunikat o braku wyników jest tą kotwicą.
 * Przy adresach (wayback, strona): komunikat o braku pod tym `url` (z www i bez www to ten sam adres).
 */
export type Absence =
  | { anchor: string; tool: 'google' | 'dane' | RegistryId; keywords: string[] }
  | { anchor: string; tool: 'tineye'; art: ArtId }
  | { anchor: string; tool: 'wayback' | 'strona'; url: string }

/** Wyszukiwarki-rejestry o wspólnym silniku (src/data/web/registries.ts, src/apps/edge/RegistryPage.tsx). */
export type RegistryId =
  | 'ceidg'
  | 'krs'
  | 'vat'
  | 'knf'
  | 'cert'
  | 'virustotal'
  | 'hibp'
  | 'numery'
  | 'trustpilot'
  | 'ceneo'
  | 'reklamy'
  | 'leki'
  | 'gif'
  | 'gis'
  | 'lekarze'
  | 'scholar'

/** Wpis w rejestrze. Znajduje go zapytanie, którego każde słowo zaczyna się od któregoś z `keys` (cyfry bez spacji). */
export type RegistryRecord = { registry: RegistryId; keys: string[]; title: string; sub?: string; blocks: WebBlock[] }

/** Wiadomość w Poczcie (skrzynka redakcji; czytelnicy przesyłają tu podejrzane maile jako załącznik .eml). */
export type Mail = {
  id: string
  folder: 'inbox' | 'junk'
  from: { name: string; address: string }
  to: string
  /** np. '17.12.2026, 8:14' */
  date: string
  subject: string
  body: WebBlock[]
  /** szczegóły techniczne („Pokaż nagłówki”) */
  headers?: { label: string; value: string; anchor?: string }[]
  /** kotwica na wierszu nadawcy (nazwa i adres) */
  fromAnchor?: string
  attachments?: { name: string; blocks: WebBlock[] }[]
}

/** Rozmowa w Łączu z telefonem: SMS-y i czaty, które czytelnicy udostępnili redakcji. */
export type Thread = {
  id: string
  app: 'SMS' | 'WhatsApp'
  /** nazwa nadawcy albo kontaktu */
  name: string
  number?: string
  /** czyj to telefon, np. 'telefon pani Ewy' */
  owner: string
  /** informacje o kontakcie nad rozmową */
  info?: { text: string; anchor?: string }[]
  messages: {
    from: 'them' | 'me' | 'date'
    text: string
    when?: string
    /** mały dopisek nad wiadomością, np. „Przekazana wiele razy” */
    tag?: string
    link?: { text: string; url: string }
    image?: { art: ArtId; file: string }
    anchor?: string
  }[]
}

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
  records?: RegistryRecord[]
  mails?: Mail[]
  threads?: Thread[]
  /** wynik wykrywacza AI (procent) dla ilustracji; pozostałe obrazy dostają wynik „na oko” */
  ai?: Partial<Record<ArtId, { score: number; anchor?: string }>>
  /** treść kodu QR widocznego na ilustracji */
  qr?: Partial<Record<ArtId, { text: string; anchor?: string }>>
  /** wynik na wyświetlaczu Kalkulatora, który jest dowodem (z dokładnością do `tolerance`) */
  calc?: { value: number; tolerance: number; anchor: string }[]
  /** wynik SunCalc dla daty ('2026-12-17') i godzin (ułamkowo, np. 7.5–8.5) */
  sun?: { date: string; from: number; to: number; anchor: string }[]
}
