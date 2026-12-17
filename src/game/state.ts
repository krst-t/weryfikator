import { createContext, useContext } from 'react'
import { CASE_BY_ID, CASES } from '../data/cases'
import { GAME_CONFIG } from './config'
import type { Attachment, Case, FolderId, ToolId, Verdict } from './types'

export const VERDICTS: { id: Verdict; label: string; hint: string }[] = [
  { id: 'prawda', label: 'Prawda', hint: 'informacja zgadza się z faktami' },
  { id: 'falsz', label: 'Fałsz', hint: 'informacja jest nieprawdziwa' },
  { id: 'manipulacja', label: 'Manipulacja', hint: 'prawdziwy materiał w fałszywym kontekście albo przekręcony' },
  { id: 'satyra', label: 'Satyra', hint: 'żart, który ktoś wziął na serio' },
  { id: 'niepotwierdzone', label: 'Niepotwierdzone', hint: 'brakuje danych, żeby to rozstrzygnąć' },
]
export const verdictLabel = (v: Verdict) => VERDICTS.find((x) => x.id === v)!.label

export const TOOL_NAMES: Record<ToolId, string> = {
  'google-search': 'Wyszukiwarka Google',
  'google-lens': 'Google Lens',
  tineye: 'TinEye',
  'wayback-machine': 'Wayback Machine',
  whois: 'WHOIS',
  'google-maps': 'Mapy Google',
  'profile-analyzer': 'Analizator profili',
  'public-data': 'Dane publiczne',
  'file-properties': 'Właściwości pliku',
}

/** najwyżej tyle dowodów można dołączyć do werdyktu */
export const MAX_ATTACHED = 3

/** Typ danych przeciąganego dowodu (przeciąganie z narzędzi do komunikatora). */
export const EVIDENCE_MIME = 'application/x-weryfikator-evidence'
/** Typ danych przeciąganego pliku z załącznika (później: do Google Lens, na pulpit). */
export const FILE_MIME = 'application/x-weryfikator-file'

export const BOSS = { name: 'Marta Zielińska', role: 'szefowa działu', initials: 'MZ' }

export type CaseResult = {
  verdict: Verdict
  correct: boolean
  evidence: string[]
  elapsedMs: number
  overtime: boolean
  points: { verdict: number; evidence: number; time: number; total: number }
  /** zmiana zaufania czytelników (punkty procentowe) */
  reputation: number
  /** trafne dowody, których gracz nie dołączył */
  missed: string[]
}

export type CaseProgress = {
  /** czas gry, w którym przyszło zgłoszenie */
  startedAt: number
  /** dowody, które gracz zobaczył w narzędziach */
  found: string[]
  /** dowody dołączone do werdyktu */
  attached: string[]
  result?: CaseResult
}

export type ChatMessage = { id: number; time: number } & (
  | { from: 'boss'; kind: 'text'; text: string }
  | { from: 'boss'; kind: 'case'; caseId: string }
  | { from: 'me'; kind: 'verdict'; caseId: string }
  | { from: 'boss'; kind: 'feedback'; caseId: string }
  | { from: 'boss'; kind: 'summary' }
)

/** Plik zapisany przez gracza na dysk (np. „Zapisz obraz jako…” w Edge). */
export type SavedFile = { folder: FolderId; name: string; image: Attachment; at: number }

type GameEvent = { type: 'say'; text: string } | { type: 'nextCase' } | { type: 'feedback'; caseId: string }

export type GameState = {
  /** czas gry w ms; stoi, gdy ekran jest zablokowany */
  clock: number
  /** id spraw tej zmiany, w kolejności */
  shift: string[]
  /** indeks sprawy w toku; -1 przed pierwszą */
  current: number
  progress: Record<string, CaseProgress>
  messages: ChatMessage[]
  /** zaplanowane wiadomości szefowej (czas gry) */
  queue: { at: number; ev: GameEvent }[]
  score: number
  /** zaufanie czytelników, 0–100 */
  reputation: number
  /** wiadomości od szefowej, których gracz jeszcze nie widział */
  unread: number
  finished: boolean
  nextId: number
  /** pliki zapisane przez gracza (nowy zapis pod tą samą nazwą w tym samym folderze zastępuje stary) */
  saved: SavedFile[]
}

export type GameAction =
  | { type: 'save'; file: SavedFile }
  | { type: 'tick'; dt: number; now: number }
  | { type: 'discover' | 'attach' | 'detach'; evidence: string }
  | { type: 'submit'; verdict: Verdict; now: number }
  | { type: 'read' }

const WELCOME =
  'Cześć, witaj na pierwszej zmianie! Zgłoszenia od czytelników będę wrzucać tutaj. Każde sprawdź narzędziami, przeciągnij najważniejsze dowody do panelu sprawy po prawej i wyślij mi werdykt. Liczy się nie tylko werdykt, ale i to, czym go uzasadnisz. Pierwsze zgłoszenie już leci.'

/** Losuje sprawy na zmianę: ok. 30% prawdziwych, od łatwiejszych do trudniejszych. */
export function pickShift(pool: Case[], size: number, trueShare: number, rand = Math.random): string[] {
  const shuffle = <T,>(a: T[]) =>
    a
      .map((v) => [rand(), v] as const)
      .sort((x, y) => x[0] - y[0])
      .map(([, v]) => v)
  const n = Math.min(size, pool.length)
  const trues = shuffle(pool.filter((c) => c.correctVerdict === 'prawda'))
  const rest = shuffle(pool.filter((c) => c.correctVerdict !== 'prawda'))
  const t = Math.min(trues.length, Math.round(n * trueShare))
  const picked = [...trues.slice(0, t), ...rest.slice(0, n - t)]
  picked.push(...trues.slice(t, t + n - picked.length))
  return shuffle(picked)
    .sort((a, b) => a.difficulty - b.difficulty)
    .map((c) => c.id)
}

/** Tylko w trybie deweloperskim: ?cases=bon-energetyczny,powodz-kamieniec ustala sprawy zmiany. */
function devShift(): string[] | null {
  if (!import.meta.env.DEV) return null
  const ids = new URLSearchParams(location.search).get('cases')?.split(',').filter((id) => id in CASE_BY_ID)
  return ids?.length ? ids : null
}

export function newGame(): GameState {
  return {
    clock: 0,
    shift: devShift() ?? pickShift(CASES, GAME_CONFIG.casesPerShift, GAME_CONFIG.trueShare),
    current: -1,
    progress: {},
    messages: [],
    queue: [
      { at: 4000, ev: { type: 'say', text: WELCOME } },
      { at: 7000, ev: { type: 'nextCase' } },
    ],
    score: 0,
    reputation: 100,
    unread: 0,
    finished: false,
    nextId: 1,
    saved: [],
  }
}

/** Udostępnienia po danym czasie: fałsz rozchodzi się coraz szybciej. */
export function sharesAt(c: Case, elapsedMs: number) {
  const min = elapsedMs / 60000
  return Math.round(c.virality.shares + c.virality.perMinute * min * (1 + min / 10))
}

export function computeResult(c: Case, verdict: Verdict, attached: string[], elapsedMs: number): CaseResult {
  const limit = c.timeLimitSec * 1000
  const correct = verdict === c.correctVerdict
  const used = c.evidence.filter((e) => attached.includes(e.id))
  const good = used.filter((e) => e.relevant).length
  const bad = used.length - good
  const overtime = elapsedMs > limit
  const points = {
    verdict: correct ? 100 : 0,
    evidence: correct ? good * 30 - bad * 15 : 0,
    time: correct ? Math.round(50 * Math.max(0, 1 - elapsedMs / limit)) : 0,
    total: 0,
  }
  points.total = Math.max(0, points.verdict + points.evidence + points.time)
  return {
    verdict,
    correct,
    evidence: attached,
    elapsedMs,
    overtime,
    points,
    reputation: (correct ? (good === 0 ? -5 : 0) : -15) + (overtime ? -5 : 0),
    missed: c.evidence.filter((e) => e.relevant && !attached.includes(e.id)).map((e) => e.id),
  }
}

export const currentCaseId = (s: GameState): string | null => s.shift[s.current] ?? null

type NewMessage = ChatMessage extends infer M ? (M extends ChatMessage ? Omit<M, 'id' | 'time'> : never) : never

function say(s: GameState, msg: NewMessage, now: number): GameState {
  return {
    ...s,
    messages: [...s.messages, { ...msg, id: s.nextId, time: now } as ChatMessage],
    nextId: s.nextId + 1,
    unread: msg.from === 'boss' ? s.unread + 1 : s.unread,
  }
}

function runEvent(s: GameState, ev: GameEvent, now: number): GameState {
  switch (ev.type) {
    case 'say':
      return say(s, { from: 'boss', kind: 'text', text: ev.text }, now)
    case 'feedback':
      return {
        ...say(s, { from: 'boss', kind: 'feedback', caseId: ev.caseId }, now),
        queue: [...s.queue, { at: s.clock + 5000, ev: { type: 'nextCase' } }],
      }
    case 'nextCase': {
      const current = s.current + 1
      const id = s.shift[current]
      if (!id) return say({ ...s, current, finished: true }, { from: 'boss', kind: 'summary' }, now)
      const progress = { ...s.progress, [id]: { startedAt: s.clock, found: [], attached: [] } }
      return say({ ...s, current, progress }, { from: 'boss', kind: 'case', caseId: id }, now)
    }
  }
}

/** Zmienia postęp sprawy w toku, o ile dowód do niej należy i werdykt nie został jeszcze wysłany. */
function withEvidence(s: GameState, evidence: string, change: (p: CaseProgress) => CaseProgress): GameState {
  const id = currentCaseId(s)
  const p = id ? s.progress[id] : undefined
  if (!id || !p || p.result || !CASE_BY_ID[id].evidence.some((e) => e.id === evidence)) return s
  const next = change(p)
  return next === p ? s : { ...s, progress: { ...s.progress, [id]: next } }
}

const addUnique = (list: string[], id: string) => (list.includes(id) ? list : [...list, id])

export function gameReducer(s: GameState, a: GameAction): GameState {
  switch (a.type) {
    case 'tick': {
      let next = { ...s, clock: s.clock + a.dt }
      // wiadomości wychodzą w kolejności zaplanowania
      while (next.queue.length && next.queue[0].at <= next.clock) {
        const [{ ev }, ...queue] = next.queue
        next = runEvent({ ...next, queue }, ev, a.now)
      }
      return next
    }
    case 'discover':
      return withEvidence(s, a.evidence, (p) => (p.found.includes(a.evidence) ? p : { ...p, found: [...p.found, a.evidence] }))
    case 'attach':
      return withEvidence(s, a.evidence, (p) =>
        p.attached.includes(a.evidence) || p.attached.length >= MAX_ATTACHED
          ? p
          : { ...p, found: addUnique(p.found, a.evidence), attached: [...p.attached, a.evidence] },
      )
    case 'detach':
      return withEvidence(s, a.evidence, (p) => ({ ...p, attached: p.attached.filter((id) => id !== a.evidence) }))
    case 'submit': {
      const id = currentCaseId(s)
      const p = id ? s.progress[id] : undefined
      if (!id || !p || p.result) return s
      const result = computeResult(CASE_BY_ID[id], a.verdict, p.attached, s.clock - p.startedAt)
      const next: GameState = {
        ...s,
        progress: { ...s.progress, [id]: { ...p, result } },
        score: s.score + result.points.total,
        reputation: Math.max(0, Math.min(100, s.reputation + result.reputation)),
        queue: [...s.queue, { at: s.clock + 1800, ev: { type: 'feedback', caseId: id } }],
      }
      return say(next, { from: 'me', kind: 'verdict', caseId: id }, a.now)
    }
    case 'read':
      return s.unread ? { ...s, unread: 0 } : s
    case 'save':
      return {
        ...s,
        saved: [...s.saved.filter((f) => !(f.folder === a.file.folder && f.name === a.file.name)), a.file],
      }
  }
}

/** Czy szefowa właśnie pisze (wiadomość wyjdzie za chwilę). */
export const isTyping = (s: GameState) => s.queue.some((q) => q.at - s.clock <= 2200)

export type GameApi = GameState & {
  typing: boolean
  /** narzędzie pokazało dowód: od teraz gracz go „zna” */
  discover: (evidence: string) => void
  attach: (evidence: string) => void
  detach: (evidence: string) => void
  submit: (verdict: Verdict) => void
  read: () => void
  saveFile: (file: Omit<SavedFile, 'at'>) => void
}

export const GameContext = createContext<GameApi | null>(null)
/** Osobno, żeby pulpit (plakietka na pasku zadań) nie odświeżał się przy każdym tyknięciu zegara gry. */
export const GameUnreadContext = createContext(0)

export function useGame(): GameApi {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame musi być użyte wewnątrz <GameProvider>')
  return ctx
}

export const useGameUnread = () => useContext(GameUnreadContext)
