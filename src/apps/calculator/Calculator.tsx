import { useEffect, useReducer, useRef } from 'react'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import { EMPTY, press, toNumber } from './calc'
import './calculator.css'

const KEYS = ['%', 'C', '⌫', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '±', '0', ',', '=']
const KEYBOARD: Record<string, string> = { '/': '÷', '*': '×', '-': '−', '+': '+', Enter: '=', '=': '=', '.': ',', ',': ',', Backspace: '⌫', Escape: 'C', Delete: 'C', '%': '%' }

/** Kalkulator Windows w trybie standardowym. Wynik (z działaniem nad nim) można wyciąć jako dowód. */
export function Calculator() {
  const web = useWeb()
  const [c, dispatch] = useReducer(press, EMPTY)
  const root = useRef<HTMLDivElement>(null)
  // po otwarciu okna od razu działa klawiatura
  useEffect(() => root.current?.focus({ preventScroll: true }), [])
  // dowodem jest dopiero wynik działania, a nie liczba przepisana z ekranu
  const anchor = c.line.endsWith('=') ? web.calcAnchor(toNumber(c.shown)) : undefined
  return (
    <div
      className="calc"
      tabIndex={0}
      ref={root}
      onKeyDown={(e) => {
        const key = /^\d$/.test(e.key) ? e.key : KEYBOARD[e.key]
        if (!key || e.ctrlKey || e.metaKey) return
        e.preventDefault()
        dispatch(key)
      }}
    >
      <p className="calc-mode">Standardowy</p>
      <Anchor anchor={anchor} className="calc-screen">
        <small>{c.line || '\u00a0'}</small>
        <output style={{ fontSize: c.shown.length > 11 ? 24 : 40 }}>{c.shown}</output>
      </Anchor>
      <div className="calc-keys">
        {KEYS.map((k) => (
          <button key={k} className={/[\d,±]/.test(k) ? '' : k === '=' ? 'eq' : 'op'} onClick={() => dispatch(k)} aria-label={k}>
            {k}
          </button>
        ))}
      </div>
    </div>
  )
}
