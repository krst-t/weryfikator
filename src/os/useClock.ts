import { useEffect, useState } from 'react'
import { gameNow } from '../game/clock'

/** Czas w świecie gry (src/game/clock.ts), odświeżany co sekundę. */
export function useClock() {
  const [now, setNow] = useState(() => new Date(gameNow()))
  useEffect(() => {
    const t = setInterval(() => setNow(new Date(gameNow())), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

export const fmtTime = (d: Date) =>
  d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })

/** Format z paska zadań: 17.12.2026 */
export const fmtShortDate = (d: Date) =>
  d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' })

/** Format z ekranu blokady: czwartek, 17 grudnia */
export const fmtLongDate = (d: Date) =>
  d.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })
