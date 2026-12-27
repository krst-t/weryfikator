import { CASE_BY_ID } from '../data/cases'
import { gameNow } from './clock'
import type { GameState } from './state'

/** Zapis w przeglądarce gracza (localStorage): zmiana w toku i dorobek ze wszystkich zmian. */
const SHIFT_KEY = 'weryfikator:zmiana'
const CAREER_KEY = 'weryfikator:dorobek'
const VERSION = 1

export type Career = {
  shifts: number
  cases: number
  correct: number
  best: number
  /** sprawy, które gracz już rozwiązywał; losujemy je dopiero, gdy skończą się nowe */
  seen: string[]
}
export const NO_CAREER: Career = { shifts: 0, cases: 0, correct: 0, best: 0, seen: [] }

/** Przeglądarka może blokować zapis (tryb prywatny, brak miejsca): gra działa wtedy bez niego. */
function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}
function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // bez zapisu
  }
}

export const saveShift = (state: GameState) => write(SHIFT_KEY, state.finished ? null : { v: VERSION, at: gameNow(), state })
export const clearShift = () => write(SHIFT_KEY, null)

/** Zapisana zmiana, o ile pasuje do tej wersji gry i nie jest skończona. */
export function loadShift(): { at: number; state: GameState } | null {
  const s = read(SHIFT_KEY) as { v?: number; at: number; state: GameState } | null
  if (s?.v !== VERSION || !Array.isArray(s.state?.shift) || !s.state.shift.every((id) => id in CASE_BY_ID)) return null
  return s.state.finished ? null : { at: s.at, state: s.state }
}

export function loadCareer(): Career {
  const c = read(CAREER_KEY) as Partial<Career> | null
  return { ...NO_CAREER, ...c, seen: Array.isArray(c?.seen) ? c.seen : [] }
}
export const clearCareer = () => write(CAREER_KEY, null)

/** Dorobek po skończonej zmianie. */
export function addShift(c: Career, s: GameState): Career {
  const results = s.shift.flatMap((id) => s.progress[id]?.result ?? [])
  return {
    shifts: c.shifts + 1,
    cases: c.cases + results.length,
    correct: c.correct + results.filter((r) => r.correct).length,
    best: Math.max(c.best, s.score),
    seen: [...new Set([...c.seen, ...s.shift])],
  }
}
export const recordShift = (s: GameState) => write(CAREER_KEY, addShift(loadCareer(), s))

/** Stopień zależy od liczby trafnych werdyktów, a nie od czasu gry. */
const RANKS: [number, string][] = [
  [40, 'Szef działu weryfikacji'],
  [25, 'Starszy weryfikator'],
  [13, 'Weryfikator'],
  [5, 'Młodszy weryfikator'],
  [0, 'Stażysta'],
]
export const rankOf = (correct: number) => RANKS.find(([n]) => correct >= n)![1]
export const nextRank = (correct: number) => RANKS.findLast(([n]) => n > correct)
