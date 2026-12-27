import type { Evidence, Grade, ToolId } from '../../game/types'

/** Skrót do zapisu dowodu: id, narzędzie, ocena, opis, uzasadnienie i kotwice. */
export const ev = (id: string, tool: ToolId, grade: Grade, label: string, reason: string, ...anchors: string[]): Evidence => ({ id, tool, grade, label, reason, anchors })
