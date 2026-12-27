import { useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react'
import { CASE_BY_ID } from '../data/cases'
import { webForCase } from '../data/web'
import { gameNow } from './clock'
import { loadCareer, loadShift, recordShift, saveShift } from './save'
import { useSystem } from '../os/system/state'
import {
  BOSS,
  currentCaseId,
  GameContext,
  GameUnreadContext,
  gameReducer,
  isTyping,
  newGame,
  verdictLabel,
  type ChatMessage,
  type GameApi,
  type GameState,
  type NewClip,
  type SavedFile,
} from './state'
import type { Verdict } from './types'
import { WebContext } from './web'

/** co tyle ms przesuwa się zegar gry */
const TICK = 500

type Props = {
  /** ekran zablokowany: zegar gry stoi, szefowa nie pisze */
  paused: boolean
  /** okno komunikatora jest na wierzchu, więc wiadomości nie wyskakują jako powiadomienia */
  chatVisible: boolean
  /** wznów zapisaną zmianę zamiast zaczynać nową */
  resume: boolean
  /** gracz chce zacząć kolejną zmianę */
  onNewShift: () => void
  children: ReactNode
}

/** Treść powiadomienia o nowej wiadomości od szefowej. */
function preview(m: ChatMessage, s: GameState): string {
  switch (m.kind) {
    case 'text':
      return m.text
    case 'case':
      return `Nowe zgłoszenie: ${CASE_BY_ID[m.caseId].title}. ${CASE_BY_ID[m.caseId].claim}`
    case 'feedback': {
      const r = s.progress[m.caseId].result!
      return r.correct
        ? `Dobra robota, to ${verdictLabel(r.verdict).toLowerCase()}! +${r.points.total} pkt`
        : `Niestety, to nie ${verdictLabel(r.verdict).toLowerCase()}. Zobacz wyjaśnienie.`
    }
    case 'summary':
      return 'Koniec zmiany! Zobacz podsumowanie.'
    case 'verdict':
      return ''
  }
}

/** Rozgrywka jednej zmiany: sprawy, dowody, werdykty, punkty i zegar wirusowości. */
export function GameProvider({ paused, chatVisible, resume, onNewShift, children }: Props) {
  const [state, dispatch] = useReducer(gameReducer, null, () => (resume && loadShift()?.state) || newGame(loadCareer().seen))
  const { notify, hideToast } = useSystem()

  useEffect(() => {
    if (paused) return
    let last = performance.now()
    const t = setInterval(() => {
      const now = performance.now()
      dispatch({ type: 'tick', dt: now - last, now: gameNow() })
      last = now
    }, TICK)
    return () => clearInterval(t)
  }, [paused])

  // nowe wiadomości od szefowej wyskakują jako powiadomienia, chyba że gracz ma komunikator przed sobą
  // po wznowieniu zmiany stare wiadomości nie wyskakują drugi raz
  const notified = useRef(state.messages.at(-1)?.id ?? 0)
  useEffect(() => {
    const fresh = state.messages.filter((m) => m.id > notified.current && m.from === 'boss')
    notified.current = state.messages.at(-1)?.id ?? 0
    if (chatVisible) return
    for (const m of fresh) {
      notify({ app: 'messenger', appName: 'Komunikator redakcji', title: `${BOSS.name} (${BOSS.role})`, body: preview(m, state) })
    }
  }, [state, chatVisible, notify])

  // otwarcie komunikatora zamyka dymek, który zasłaniałby przycisk „Wyślij werdykt”
  useEffect(() => {
    if (chatVisible) hideToast()
  }, [chatVisible, hideToast])

  // zapis: po każdej wiadomości i zmianie w teczce od razu, a sam upływ czasu co kilka sekund i przy zamykaniu karty
  const latest = useRef(state)
  useEffect(() => {
    latest.current = state
  })
  useEffect(() => saveShift(latest.current), [state.messages, state.progress, state.saved])
  useEffect(() => {
    const save = () => saveShift(latest.current)
    const t = setInterval(save, 5000)
    window.addEventListener('pagehide', save)
    return () => {
      clearInterval(t)
      window.removeEventListener('pagehide', save)
      save()
    }
  }, [])
  // koniec zmiany: dorobek zapisujemy raz
  const recorded = useRef(state.finished)
  useEffect(() => {
    if (!state.finished || recorded.current) return
    recorded.current = true
    recordShift(state)
  }, [state])

  const actions = useMemo(
    () => ({
      discover: (anchor: string) => dispatch({ type: 'discover', anchor }),
      addClip: (clip: NewClip) => dispatch({ type: 'clip', clip }),
      removeClip: (clip: number) => dispatch({ type: 'removeClip', clip }),
      attach: (clip: number) => dispatch({ type: 'attach', clip }),
      detach: (clip: number) => dispatch({ type: 'detach', clip }),
      submit: (verdict: Verdict) => dispatch({ type: 'submit', verdict, now: gameNow() }),
      read: () => dispatch({ type: 'read' }),
      saveFile: (file: Omit<SavedFile, 'at'>) => dispatch({ type: 'save', file: { ...file, at: gameNow() } }),
      sendForm: (url: string) => dispatch({ type: 'form', url }),
    }),
    [],
  )

  const api = useMemo<GameApi>(() => ({ ...state, ...actions, newShift: onNewShift, typing: isTyping(state) }), [state, actions, onNewShift])
  // widoczny internet zmienia się tylko z nową sprawą (webForCase zapamiętuje zbiory)
  const web = webForCase(currentCaseId(state))

  return (
    <GameContext.Provider value={api}>
      <WebContext.Provider value={web}>
        <GameUnreadContext.Provider value={state.unread}>{children}</GameUnreadContext.Provider>
      </WebContext.Provider>
    </GameContext.Provider>
  )
}
