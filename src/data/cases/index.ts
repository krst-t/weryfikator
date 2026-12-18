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

/** Kotwice w treści, których wycinek jest tym dowodem. */
export const anchorsOf = (e: Evidence): string[] => e.anchors ?? [e.id]

/** Dowód sprawy, który wskazuje kotwica (ta sama kotwica w innej sprawie może znaczyć co innego albo nic). */
export const evidenceAt = (c: Case, anchor: string | null): Evidence | undefined =>
  anchor ? c.evidence.find((e) => anchorsOf(e).includes(anchor)) : undefined
