/**
 * Model danych spraw (zgłoszeń do weryfikacji). Sprawy leżą w src/data/cases/ jako dane, nie kod.
 */

export type Verdict = 'prawda' | 'falsz' | 'manipulacja' | 'satyra' | 'niepotwierdzone'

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

export type Evidence = {
  /** unikalne w całej puli, np. 'powodz-lens' */
  id: string
  tool: ToolId
  /** krótki opis, który trafia na listę dowodów w komunikatorze */
  label: string
  /** czy dowód rzeczywiście wspiera poprawny werdykt (fałszywe tropy = false) */
  relevant: boolean
}

/** Ilustracje rysowane w SVG (src/data/art.tsx). */
export type ArtId = 'flood' | 'cat-tram' | 'rynkowa' | 'rynek'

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
  /** pola metadanych, które są dowodem w sprawie, np. { taken: 'powodz-exif' } */
  evidence?: Partial<Record<keyof ImageMeta, string>>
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

export type Difficulty = 1 | 2 | 3

export type Case = {
  id: string
  title: string
  /** wiadomość od szefowej w komunikatorze */
  brief: string
  material: Material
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
}
