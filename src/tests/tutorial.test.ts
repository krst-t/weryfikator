import { describe, expect, it } from 'vitest'
import { CLIP_HINT, gameReducer, type GameAction, type GameState } from '../game/state'

const state = (): GameState => ({
  clock: 10_000,
  shift: ['powodz-kamieniec', 'koty-w-tramwajach'],
  current: 0,
  progress: { 'powodz-kamieniec': { startedAt: 7000, found: [], clips: [], attached: [], formsSent: [] } },
  messages: [],
  queue: [],
  score: 0,
  reputation: 100,
  unread: 0,
  finished: false,
  nextId: 1,
  nextClip: 1,
  saved: [],
  clipHintSent: false,
})

const clip: GameAction = { type: 'clip', clip: { anchor: null, source: { title: 't' }, lines: [], ratio: 1 } }
const tick: GameAction = { type: 'tick', dt: 2000, now: 0 }

describe('samouczek wycinania', () => {
  it('po pierwszym wycinku szefowa pisze jedną wiadomość, tylko raz na zmianę', () => {
    let s = gameReducer(state(), clip)
    s = gameReducer(s, tick)
    s = gameReducer(s, clip)
    s = gameReducer(s, tick)
    const hints = s.messages.filter((m) => m.kind === 'text' && m.text === CLIP_HINT)
    expect(hints).toHaveLength(1)
    expect(s.progress['powodz-kamieniec'].clips).toHaveLength(2)
  })

  it('wycinek bez sprawy w toku nie uruchamia samouczka', () => {
    const s = gameReducer({ ...state(), current: -1 }, clip)
    expect(s.clipHintSent).toBe(false)
    expect(s.queue).toHaveLength(0)
  })
})

describe('formularz na stronie', () => {
  it('zapisuje tylko adres strony, raz, i tylko w sprawie w toku', () => {
    const form: GameAction = { type: 'form', url: 'kamieniec-info24.pl/bon-energetyczny' }
    let s = gameReducer(state(), form)
    s = gameReducer(s, form)
    expect(s.progress['powodz-kamieniec'].formsSent).toEqual(['kamieniec-info24.pl/bon-energetyczny'])
    const before = { ...state(), current: -1 }
    expect(gameReducer(before, form)).toBe(before)
  })
})
