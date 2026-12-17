/**
 * Model danych spraw (zgłoszeń do weryfikacji). Szkic, który będzie rozwijany
 * razem z aplikacjami. Sprawy leżą w src/data/cases/ jako dane, nie kod.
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
  id: string
  tool: ToolId
  /** krótki opis, który trafia na listę dowodów w komunikatorze */
  label: string
  /** czy dowód rzeczywiście wspiera poprawny werdykt (fałszywe tropy = false) */
  relevant: boolean
}

export type Difficulty = 1 | 2 | 3

export type Case = {
  id: string
  title: string
  /** wiadomość od szefowej w komunikatorze */
  brief: string
  difficulty: Difficulty
  /** tematy pomagające losować różnorodny zestaw (np. 'zdjecie', 'domena', 'boty') */
  tags: string[]
  correctVerdict: Verdict
  evidence: Evidence[]
  /** wyjaśnienie pokazywane po werdykcie */
  explanation: string
  /** czas na sprawę w sekundach (presja czasu) */
  timeLimitSec: number
}
