import { createContext, useContext } from 'react'
import { CASE_BY_ID, CASES, evidenceAt } from '../data/cases'
import { GAME_CONFIG } from './config'
import type { Attachment, Case, Clip, FolderId, Grade, ToolId, Verdict } from './types'

export const VERDICTS: { id: Verdict; label: string; hint: string }[] = [
  { id: 'prawda', label: 'Prawda', hint: 'informacja zgadza się z faktami' },
  { id: 'falsz', label: 'Fałsz', hint: 'informacja jest nieprawdziwa' },
  { id: 'manipulacja', label: 'Manipulacja', hint: 'prawdziwy materiał w fałszywym kontekście albo przekręcony' },
  { id: 'oszustwo', label: 'Oszustwo', hint: 'ktoś chce wyłudzić pieniądze, dane albo kliknięcie' },
  { id: 'satyra', label: 'Satyra', hint: 'żart, który ktoś wziął na serio' },
  { id: 'niepotwierdzone', label: 'Niepotwierdzone', hint: 'brakuje danych, żeby to rozstrzygnąć' },
]
export const verdictLabel = (v: Verdict) => VERDICTS.find((x) => x.id === v)!.label

/** Jak szefowa nazywa dowód danego poziomu w odpowiedzi na werdykt. */
export const GRADE_LABELS: Record<Grade, string> = { trafny: 'Trafny dowód', slaby: 'Słaby dowód', bledny: 'Fałszywy trop' }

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
  mail: 'Poczta',
  phone: 'Łącze z telefonem',
  registry: 'Rejestry i bazy',
  video: 'Podgląd klatek nagrania',
  calculator: 'Kalkulator',
  suncalc: 'SunCalc',
  qr: 'Dekoder kodów QR',
  'ai-detector': 'Wykrywacz AI',
  observation: 'uważne oglądanie',
}

/** najwyżej tyle wycinków można dołączyć do werdyktu */
export const MAX_ATTACHED = 3

/** Typ danych przeciąganego wycinka (z teczki sprawy do dowodów werdyktu). */
export const CLIP_MIME = 'application/x-weryfikator-clip'
/** Typ danych przeciąganego pliku z załącznika (później: do Google Lens, na pulpit). */
export const FILE_MIME = 'application/x-weryfikator-file'

export const BOSS = { name: 'Marta Zielińska', role: 'szefowa działu', initials: 'MZ' }

/** Wycinek wysłany z werdyktem i to, czym okazał się w tej sprawie. */
export type SentClip = {
  clip: Clip
  /** dowód, który wskazuje; null = wycinek nic nie wnosi do sprawy */
  evidence: string | null
  /** ocena tego dowodu w sprawie; null = wycinek bez dowodu */
  grade: Grade | null
  /** ten sam dowód był już w innym wycinku tego werdyktu (liczy się raz) */
  repeat: boolean
}

export type CaseResult = {
  verdict: Verdict
  correct: boolean
  sent: SentClip[]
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
  /** dowody, których kotwice gracz miał na ekranie */
  found: string[]
  /** teczka sprawy: wszystkie wycinki zrobione w czasie tej sprawy */
  clips: Clip[]
  /** id wycinków dołączonych do werdyktu, w kolejności */
  attached: number[]
  /** adresy stron, na których gracz wysłał formularz (bez wpisanych danych); szefowa mówi o tym po werdykcie */
  formsSent: string[]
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
  /** id następnego wycinka */
  nextClip: number
  /** pliki zapisane przez gracza (nowy zapis pod tą samą nazwą w tym samym folderze zastępuje stary) */
  saved: SavedFile[]
  /** szefowa już wyjaśniła, co zrobić z wycinkiem (samouczek: raz na zmianę) */
  clipHintSent: boolean
}

/** Wycinek prosto z Narzędzia Wycinanie, zanim trafi do teczki. */
export type NewClip = Omit<Clip, 'id' | 'at'>

export type GameAction =
  | { type: 'save'; file: SavedFile }
  | { type: 'tick'; dt: number; now: number }
  | { type: 'discover'; anchor: string }
  | { type: 'clip'; clip: NewClip }
  | { type: 'attach' | 'detach' | 'removeClip'; clip: number }
  | { type: 'submit'; verdict: Verdict; now: number }
  | { type: 'read' }
  | { type: 'form'; url: string }

/** samouczek po pierwszym wycinku w zmianie */
export const CLIP_HINT = 'Masz wycinek w teczce. Dołącz go do werdyktu przyciskiem „Dołącz” albo przeciągnij go do dowodów werdyktu.'

const WELCOME =
  'Cześć, witaj na zmianie! Zgłoszenia od czytelników będę wrzucać tutaj. Każde sprawdź narzędziami. To, co potwierdza Twój werdykt, wytnij Narzędziem Wycinanie (nożyczki na pasku zadań albo Ctrl+Shift+S). Wycinki trafią do teczki sprawy po prawej. Wybierz z niej najważniejsze, najwyżej trzy, i wyślij mi werdykt. Liczy się nie tylko werdykt, ale i to, czym go uzasadnisz. Pierwsze zgłoszenie już leci.'

/**
 * Zasady zestawu spraw na jedną zmianę (PLAN_SPRAWY.md, sekcja 1), od najważniejszej.
 * Gdy w małej puli nie da się spełnić wszystkich, ustępują od końca listy: najpierw tematy i haczyki,
 * na końcu limit Oszustw.
 */
export const SHIFT_RULES = ['oszustwa', 'inny-werdykt', 'wykluczenia', 'latwa', 'haczyki', 'tematy'] as const
export type ShiftRule = (typeof SHIFT_RULES)[number]

/** najwyżej tyle Oszustw na zmianę */
export const MAX_SCAMS = 2
/** werdykty spoza par Prawda/Oszustwo; co najmniej jeden na zmianę, jeśli są w puli */
const OTHER_VERDICTS: Verdict[] = ['satyra', 'niepotwierdzone', 'falsz']
const mainHook = (c: Case) => c.tags[0]
/** najwyżej tyle spraw o tym samym temacie (drugi i dalsze `tags`, np. zdrowie, liczby, sklep) */
export const MAX_THEME = 2
const sameTheme = (c: Case, t: string) => c.tags.slice(1).includes(t)

/** Czy dodanie sprawy do zestawu łamie którąś z zasad parowych (limit Oszustw, wykluczenia, haczyki). */
function clashes(c: Case, picked: Case[], rules: readonly ShiftRule[]): boolean {
  if (rules.includes('oszustwa') && c.correctVerdict === 'oszustwo' && picked.filter((p) => p.correctVerdict === 'oszustwo').length >= MAX_SCAMS)
    return true
  if (rules.includes('wykluczenia') && picked.some((p) => p.excludeWith?.includes(c.id) || c.excludeWith?.includes(p.id))) return true
  if (rules.includes('haczyki') && mainHook(c) && picked.some((p) => mainHook(p) === mainHook(c))) return true
  if (rules.includes('tematy') && c.tags.slice(1).some((t) => picked.filter((p) => sameTheme(p, t)).length >= MAX_THEME)) return true
  return false
}

/**
 * Zasady, których zestaw (w kolejności zmiany) nie spełnia; `pool` mówi, czego w ogóle można było wymagać.
 * Pusta lista = zmiana zgodna ze wszystkimi zasadami.
 */
export function shiftProblems(shift: Case[], pool: Case[]): ShiftRule[] {
  const out: ShiftRule[] = []
  if (shift.filter((c) => c.correctVerdict === 'oszustwo').length > MAX_SCAMS) out.push('oszustwa')
  if (pool.some((c) => OTHER_VERDICTS.includes(c.correctVerdict)) && !shift.some((c) => OTHER_VERDICTS.includes(c.correctVerdict))) out.push('inny-werdykt')
  if (shift.some((c, i) => shift.slice(i + 1).some((d) => c.excludeWith?.includes(d.id) || d.excludeWith?.includes(c.id)))) out.push('wykluczenia')
  if (pool.some((c) => c.difficulty === 1) && shift[0]?.difficulty !== 1) out.push('latwa')
  if (new Set(shift.map(mainHook)).size < shift.length) out.push('haczyki')
  if (shift.some((c) => c.tags.slice(1).some((t) => shift.filter((d) => sameTheme(d, t)).length > MAX_THEME))) out.push('tematy')
  return out
}

/** prób losowania na każdym poziomie zasad, zanim któraś ustąpi */
const ATTEMPTS = 60

/**
 * Losuje sprawy na zmianę: ok. `trueShare` spraw prawdziwych, zasady z SHIFT_RULES,
 * od łatwiejszych do trudniejszych (pierwsza łatwa). Nigdy się nie zawiesza: przy małej puli
 * zasady ustępują po kolei, a bez żadnej zasady zestaw zawsze się składa.
 */
export function pickShift(pool: Case[], size: number, trueShare: number, rand = Math.random): string[] {
  const shuffle = <T,>(a: T[]) =>
    a
      .map((v) => [rand(), v] as const)
      .sort((x, y) => x[0] - y[0])
      .map(([, v]) => v)
  const n = Math.min(size, pool.length)
  const trueTarget = Math.round(n * trueShare)

  const attempt = (rules: readonly ShiftRule[]): Case[] | null => {
    const order = shuffle(pool)
    const picked: Case[] = []
    const add = (c: Case | undefined) => {
      if (c && picked.length < n && !picked.includes(c) && !clashes(c, picked, rules)) picked.push(c)
    }
    if (rules.includes('latwa')) add(order.find((c) => c.difficulty === 1 && !clashes(c, picked, rules)))
    if (rules.includes('inny-werdykt')) add(order.find((c) => OTHER_VERDICTS.includes(c.correctVerdict) && !picked.includes(c) && !clashes(c, picked, rules)))
    const trues = order.filter((c) => c.correctVerdict === 'prawda')
    for (const c of trues) if (picked.filter((p) => p.correctVerdict === 'prawda').length < trueTarget) add(c)
    for (const c of order) if (c.correctVerdict !== 'prawda') add(c)
    // za mało spraw innych niż prawdziwe: dobieramy prawdziwe ponad cel
    for (const c of trues) add(c)
    if (picked.length < n) return null
    const shift = inShiftOrder(picked)
    const problems = shiftProblems(shift, pool)
    return problems.some((r) => rules.includes(r)) ? null : shift
  }

  /** od łatwiejszych do trudniejszych */
  const inShiftOrder = (cases: Case[]) => [...cases].sort((a, b) => a.difficulty - b.difficulty)

  for (let k = SHIFT_RULES.length; k >= 0; k--) {
    const rules = SHIFT_RULES.slice(0, k)
    for (let i = 0; i < ATTEMPTS; i++) {
      const shift = attempt(rules)
      if (shift) return shift.map((c) => c.id)
    }
  }
  return inShiftOrder(shuffle(pool).slice(0, n)).map((c) => c.id)
}

/** Tylko w trybie deweloperskim: ?cases=bon-energetyczny,powodz-kamieniec ustala sprawy zmiany. */
function devShift(): string[] | null {
  if (!import.meta.env.DEV) return null
  const ids = new URLSearchParams(location.search).get('cases')?.split(',').filter((id) => id in CASE_BY_ID)
  return ids?.length ? ids : null
}

/**
 * Pula na następną zmianę: najpierw sprawy, których gracz jeszcze nie widział. Gdy zostało ich za mało,
 * żeby ułożyć zmianę zgodną z zasadami, wracają wszystkie.
 */
export function freshPool(cases: Case[], seen: string[], size: number): Case[] {
  const fresh = cases.filter((c) => !seen.includes(c.id))
  if (fresh.length < size) return cases
  const shift = pickShift(fresh, size, GAME_CONFIG.trueShare).map((id) => fresh.find((c) => c.id === id)!)
  return shiftProblems(shift, cases).length ? cases : fresh
}

export function newGame(seen: string[] = []): GameState {
  return {
    clock: 0,
    shift: devShift() ?? pickShift(freshPool(CASES, seen, GAME_CONFIG.casesPerShift), GAME_CONFIG.casesPerShift, GAME_CONFIG.trueShare),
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
    nextClip: 1,
    saved: [],
    clipHintSent: false,
  }
}

/** Udostępnienia po danym czasie: fałsz rozchodzi się coraz szybciej. */
export function sharesAt(c: Case, elapsedMs: number) {
  const min = elapsedMs / 60000
  return Math.round(c.virality.shares + c.virality.perMinute * min * (1 + min / 10))
}

/**
 * Ocenia wycinki dołączone do werdyktu. Wycinek liczy się jako dowód, jeśli trafił w kotwicę dowodu tej sprawy;
 * każdy dowód liczy się raz. Wycinek bez kotwicy nic nie daje, ale zajmuje miejsce.
 */
export function judgeClips(c: Case, clips: Clip[]): SentClip[] {
  const seen = new Set<string>()
  return clips.map((clip) => {
    const e = evidenceAt(c, clip.anchor)
    const repeat = !!e && seen.has(e.id)
    if (e) seen.add(e.id)
    return { clip, evidence: e?.id ?? null, grade: e?.grade ?? null, repeat }
  })
}

/**
 * Punkty za dowody (PLAN_SPRAWY.md, sekcja 1). Jeden trafny i jeden błędny dowód dają razem plus,
 * ale dołączanie wszystkiego na oślep się nie opłaca. Słaby dowód i wycinek bez dowodu dają 0.
 */
export const EVIDENCE_POINTS = { good: 30, weak: 0, bad: -20, badReputation: -3 }

/** Ile dowodów danego poziomu poszło z werdyktem (każdy dowód liczy się raz). */
export function gradeCounts(sent: SentClip[]): Record<Grade, number> {
  const out: Record<Grade, number> = { trafny: 0, slaby: 0, bledny: 0 }
  for (const s of sent) if (s.grade && !s.repeat) out[s.grade]++
  return out
}

export function computeResult(c: Case, verdict: Verdict, attached: Clip[], elapsedMs: number): CaseResult {
  const limit = c.timeLimitSec * 1000
  const correct = verdict === c.correctVerdict
  const sent = judgeClips(c, attached)
  const used = new Set(sent.map((s) => s.evidence).filter((id) => id !== null))
  const { trafny: good, slaby: weak, bledny: bad } = gradeCounts(sent)
  const overtime = elapsedMs > limit
  const points = {
    verdict: correct ? 100 : 0,
    evidence: correct ? good * EVIDENCE_POINTS.good + weak * EVIDENCE_POINTS.weak + bad * EVIDENCE_POINTS.bad : 0,
    time: correct ? Math.round(50 * Math.max(0, 1 - elapsedMs / limit)) : 0,
    total: 0,
  }
  points.total = Math.max(0, points.verdict + points.evidence + points.time)
  return {
    verdict,
    correct,
    sent,
    elapsedMs,
    overtime,
    points,
    // błędny dowód w artykule podważa zaufanie także wtedy, gdy werdykt jest dobry
    reputation: (correct ? (good === 0 ? -5 : 0) : -15) + (overtime ? -5 : 0) + bad * EVIDENCE_POINTS.badReputation,
    missed: c.evidence.filter((e) => e.grade === 'trafny' && !used.has(e.id)).map((e) => e.id),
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
      const progress = { ...s.progress, [id]: { startedAt: s.clock, found: [], clips: [], attached: [], formsSent: [] } }
      return say({ ...s, current, progress }, { from: 'boss', kind: 'case', caseId: id }, now)
    }
  }
}

/** Sprawa w toku, do której można jeszcze dokładać wycinki (werdykt nie wysłany). */
export function liveCase(s: GameState): { id: string; p: CaseProgress } | null {
  const id = currentCaseId(s)
  const p = id ? s.progress[id] : undefined
  return id && p && !p.result ? { id, p } : null
}

/** Zmienia postęp sprawy w toku, o ile werdykt nie został jeszcze wysłany. */
function withLive(s: GameState, change: (p: CaseProgress, caseId: string) => CaseProgress): GameState {
  const live = liveCase(s)
  if (!live) return s
  const next = change(live.p, live.id)
  return next === live.p ? s : { ...s, progress: { ...s.progress, [live.id]: next } }
}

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
      return withLive(s, (p, caseId) => {
        const e = evidenceAt(CASE_BY_ID[caseId], a.anchor)
        return !e || p.found.includes(e.id) ? p : { ...p, found: [...p.found, e.id] }
      })
    case 'clip': {
      const clip: Clip = { ...a.clip, id: s.nextClip, at: s.clock }
      const next = withLive(s, (p) => ({ ...p, clips: [...p.clips, clip] }))
      if (next === s) return s
      const added = { ...next, nextClip: s.nextClip + 1 }
      return s.clipHintSent
        ? added
        : { ...added, clipHintSent: true, queue: [...added.queue, { at: s.clock + 1500, ev: { type: 'say' as const, text: CLIP_HINT } }].sort((x, y) => x.at - y.at) }
    }
    case 'removeClip':
      return withLive(s, (p) =>
        p.clips.some((c) => c.id === a.clip)
          ? { ...p, clips: p.clips.filter((c) => c.id !== a.clip), attached: p.attached.filter((id) => id !== a.clip) }
          : p,
      )
    case 'attach':
      return withLive(s, (p) =>
        p.attached.includes(a.clip) || p.attached.length >= MAX_ATTACHED || !p.clips.some((c) => c.id === a.clip)
          ? p
          : { ...p, attached: [...p.attached, a.clip] },
      )
    case 'detach':
      return withLive(s, (p) => (p.attached.includes(a.clip) ? { ...p, attached: p.attached.filter((id) => id !== a.clip) } : p))
    case 'submit': {
      const live = liveCase(s)
      if (!live) return s
      const { id, p } = live
      const attached = p.attached.map((cid) => p.clips.find((c) => c.id === cid)!)
      const result = computeResult(CASE_BY_ID[id], a.verdict, attached, s.clock - p.startedAt)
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
    case 'form':
      return withLive(s, (p) => (p.formsSent.includes(a.url) ? p : { ...p, formsSent: [...p.formsSent, a.url] }))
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
  /** kotwica pojawiła się na ekranie: gracz widział ten fragment */
  discover: (anchor: string) => void
  /** dodaje wycinek do teczki sprawy w toku */
  addClip: (clip: NewClip) => void
  removeClip: (clip: number) => void
  attach: (clip: number) => void
  detach: (clip: number) => void
  submit: (verdict: Verdict) => void
  read: () => void
  saveFile: (file: Omit<SavedFile, 'at'>) => void
  /** gracz wysłał formularz na stronie (zapisujemy tylko adres, nigdy wpisanych danych) */
  sendForm: (url: string) => void
  /** zaczyna następną zmianę (po skończonej) */
  newShift: () => void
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
