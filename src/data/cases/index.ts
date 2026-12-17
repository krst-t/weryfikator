import type { Case } from '../../game/types'

/**
 * Pula spraw. Każda sprawa to osobny obiekt (później osobne pliki JSON w tym folderze).
 * Na jedną zmianę gra losuje GAME_CONFIG.casesPerShift spraw z tej puli.
 */
export const CASES: Case[] = []
