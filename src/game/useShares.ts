import { CASE_BY_ID } from '../data/cases'
import { sharesAt, useGame } from './state'

/** Liczba udostępnień rośnie, dopóki sprawa nie jest rozstrzygnięta. */
export function useShares(caseId: string) {
  const game = useGame()
  const p = game.progress[caseId]
  const elapsed = p ? (p.result ? p.result.elapsedMs : game.clock - p.startedAt) : 0
  return sharesAt(CASE_BY_ID[caseId], elapsed)
}
