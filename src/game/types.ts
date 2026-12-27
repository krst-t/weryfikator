/**
 * Model danych spraw (zgłoszeń do weryfikacji). Sprawy leżą w src/data/cases/ jako dane, nie kod.
 */

export type Verdict = 'prawda' | 'falsz' | 'manipulacja' | 'oszustwo' | 'satyra' | 'niepotwierdzone'

/**
 * Ocena dowodu w sprawie (PLAN_SPRAWY.md, sekcja 1): trafny rozstrzyga albo mocno wspiera werdykt,
 * słaby jest prawdziwy i na temat, ale sam niczego nie dowodzi, błędny prowadzi do złego wniosku.
 */
export type Grade = 'trafny' | 'slaby' | 'bledny'

/** Narzędzie, którym gracz może zdobyć dowód. */
export type ToolId =
  | 'google-search'
  | 'google-lens'
  | 'tineye'
  | 'wayback-machine'
  | 'whois'
  | 'google-maps'
  | 'profile-analyzer'
  | 'public-data'
  | 'file-properties' // Właściwości → Szczegóły (metadane) w Eksploratorze
  | 'mail'
  | 'phone'
  | 'registry' // rejestry i wyszukiwarki: CEIDG, KRS, CERT, VirusTotal, Trustpilot, leki…
  | 'video'
  | 'calculator'
  | 'suncalc'
  | 'qr'
  | 'ai-detector'
  | 'observation' // to, co widać na samym zgłoszeniu albo w oknie przeglądarki

export type Evidence = {
  /** unikalne w całej puli, np. 'powodz-lens' */
  id: string
  tool: ToolId
  /** opis dowodu; gracz widzi go dopiero w odpowiedzi szefowej po werdykcie */
  label: string
  /** trafny, słaby albo błędny (fałszywy trop) */
  grade: Grade
  /** jedno zdanie: dlaczego dowód jest trafny, słaby albo błędny; gracz widzi je po werdykcie */
  reason: string
  /**
   * Kotwice w treści (atrybut `anchor` stron, wyników, pól WHOIS i metadanych), których wycinek
   * jest tym dowodem; wystarczy trafić w jedną. Domyślnie [id].
   */
  anchors?: string[]
}

/** Wycinek ekranu z Narzędzia Wycinanie: to, co gracz uznał za dowód. */
export type Clip = {
  id: number
  /** czas gry (ms), kiedy powstał */
  at: number
  /** kotwica, w którą trafił wycinek; null = wycinek nie wskazuje żadnego konkretnego fragmentu */
  anchor: string | null
  /** okno, z którego pochodzi, i adres strony (w Edge) */
  source: { title: string; url?: string }
  /** tekst z wyciętego obszaru, wiersz po wierszu */
  lines: string[]
  /** fragment ilustracji: obszar w układzie współrzędnych rysunku (x, y, szer., wys.) */
  art?: { id: ArtId; box: [number, number, number, number] }
  /** proporcje wycinka (szerokość / wysokość) */
  ratio: number
}

/** Ilustracje rysowane w SVG (src/data/art.tsx). */
export type ArtId = 'flood' | 'cat-tram' | 'rynkowa' | 'rynek' | 'zrzut-dziennik' | 'zrzut-artykul' | 'zrzut-wpis'
  | 'puma'
  | 'apel'
  | 'ratusz-rozowy'
  | 'dzik-galeria'
  | 'dzik-galeria-2'
  | 'galeria'
  | 'bus-szkola'
  | 'apartamentowiec'
  | 'ewakuacja'
  | 'torowa'
  | 'ulotka-piec'
  | 'koszyk-konkurs'
  | 'zbiorka'
  | 'dokument-medyczny'
  | 'kawalerka'
  | 'hala-magazyn'
  | 'dowod-skan'
  | 'ptaki-maszt'
  | 'grafika-wybory'
  | 'grafika-matura'
  | 'bolid'
  | 'kamien'
  | 'parkometr'
  | 'parkometr-2025'
  | 'corka'
  | 'rekruterka'
  | 'torebka'
  | 'pracownia'
  | 'smartfon'
  | 'widzet-opinie'
  | 'sklep-rowery'
  | 'prezenter'
  | 'prezenter-gest'
  | 'prezenter-kuchnia'
  | 'sluchawki'
  | 'paragon-dol'
  | 'paragon-pelny'
  | 'glikostop'
  | 'doktor'
  | 'pasy-grafika'
  | 'lek-pudelko'
  | 'zorza'
  | 'kamera-miejska'
  | 'sesja-przyciete'
  | 'sesja-pelne'
  | 'wykres-bezrobocie'
  | 'pociag-czolgi'
  | 'stacja'
  | 'nalot'
  | 'wydruk-glosowanie'
  | 'posel-strazacy'
  | 'kon-z-chleba'
  | 'dym'
  | 'dym-oryginal'
  | 'fabryka'
  | 'niebo'

/** Metadane zdjęcia (EXIF), widoczne we Właściwościach pliku na karcie Szczegóły. */
export type ImageMeta = {
  width: number
  height: number
  bytes: number
  /** data wykonania, np. '14.04.2019 18:30' */
  taken?: string
  make?: string
  model?: string
  /** program, w którym zapisano plik (ślad edycji) */
  software?: string
  author?: string
  copyright?: string
  fNumber?: string
  exposure?: string
  iso?: number
  focal?: string
  flash?: string
  /** np. '50° 3′ 41″ N, 19° 56′ 18″ E' */
  gps?: string
}

/** Foldery użytkownika na symulowanym dysku (src/os/fs.ts). */
export type FolderId = 'desktop' | 'downloads' | 'documents' | 'pictures' | 'music' | 'videos'

/** Plik ze zgłoszenia: gracz zapisuje go z przeglądarki („Zapisz obraz jako…”), potem ma go w Eksploratorze i w Google Lens. */
export type Attachment = {
  file: string
  art: ArtId
  alt: string
  meta: ImageMeta
  /** kotwice przy polach metadanych, np. { taken: 'exif:ulica_rynkowa_2019.jpg:taken' } */
  anchors?: Partial<Record<keyof ImageMeta, string>>
}

/** Zgłoszony materiał, tak jak wygląda w sieci. */
export type Material =
  | {
      kind: 'post'
      /** nazwa serwisu, np. 'Facebook' (bez logo) */
      platform: string
      author: string
      handle?: string
      /** np. '9 godz.' */
      posted: string
      text: string
      /** adres wpisu w sieci (Komunikator pokazuje go jak link, a zdjęcie można zapisać dopiero w Edge) */
      url?: string
      /** profil autora (nazwa autora w Komunikatorze otwiera go w Edge) */
      authorUrl?: string
      image?: Attachment
      /** zdjęcie to pierwsza klatka nagrania (znak odtwarzania w Komunikatorze) */
      video?: boolean
      reactions: number
      comments: number
    }
  | {
      kind: 'article'
      site: string
      url: string
      headline: string
      lead: string
      image?: Attachment
    }

/** Zgłoszenie z Poczty albo z telefonu: w Komunikatorze widać skrót, a całość w aplikacji. */
export type ForwardedMaterial =
  | { kind: 'mail'; /** id wiadomości w treści sprawy */ mail: string; from: string; address: string; subject: string; preview: string; image?: undefined }
  | { kind: 'sms'; /** id rozmowy w treści sprawy */ thread: string; app: 'SMS' | 'WhatsApp'; sender: string; text: string; image?: Attachment }

export type Difficulty = 1 | 2 | 3

export type Case = {
  id: string
  title: string
  /** wiadomość od szefowej w komunikatorze */
  brief: string
  /** teza: jedno zdanie, które gracz ocenia werdyktem, np. „Sprawdź, czy ewakuacja naprawdę trwa” */
  claim: string
  material: Material | ForwardedMaterial
  difficulty: Difficulty
  /** tematy pomagające losować różnorodny zestaw (np. 'zdjecie', 'domena', 'boty') */
  tags: string[]
  correctVerdict: Verdict
  evidence: Evidence[]
  /** wyjaśnienie pokazywane po werdykcie */
  explanation: string
  /** „na co uważać następnym razem” */
  tip: string
  /** czas na sprawę w sekundach (presja czasu) */
  timeLimitSec: number
  /** udostępnienia w chwili zgłoszenia i ich przyrost na minutę */
  virality: { shares: number; perMinute: number }
  /** sprawy, do których ta nawiązuje: ich treść w internecie jest widoczna razem z tą sprawą */
  related?: string[]
  /** sprawy, których nie losujemy na tej samej zmianie co ta */
  excludeWith?: string[]
}
