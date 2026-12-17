import type { Case, Evidence } from '../../game/types'
import { biletyPodwyzka } from './bilety-podwyzka'
import { bonEnergetyczny } from './bon-energetyczny'
import { kotyWTramwajach } from './koty-w-tramwajach'
import { powodzKamieniec } from './powodz-kamieniec'

/**
 * Pula spraw: każda sprawa w osobnym pliku w tym folderze.
 * Na jedną zmianę gra losuje GAME_CONFIG.casesPerShift spraw z tej puli.
 */
export const CASES: Case[] = [powodzKamieniec, bonEnergetyczny, biletyPodwyzka, kotyWTramwajach]

export const CASE_BY_ID: Record<string, Case> = Object.fromEntries(CASES.map((c) => [c.id, c]))

export const EVIDENCE_BY_ID: Record<string, Evidence & { caseId: string }> = Object.fromEntries(
  CASES.flatMap((c) => c.evidence.map((e) => [e.id, { ...e, caseId: c.id }])),
)
