import type { Case, Clip, Difficulty, Evidence, Verdict } from '../game/types'

/** Sztuczna sprawa do testów (nie trafia do puli gry). */
export function fakeCase(id: string, over: Partial<Case> = {}): Case {
  return {
    id,
    title: id,
    brief: 'Sprawdź to.',
    claim: 'Sprawdź, czy to prawda.',
    material: { kind: 'article', site: 'Test', url: `test.pl/${id}`, headline: id, lead: '' },
    difficulty: 1,
    tags: [id],
    correctVerdict: 'prawda',
    evidence: [],
    explanation: '',
    tip: '',
    timeLimitSec: 300,
    virality: { shares: 0, perMinute: 0 },
    ...over,
  }
}

export const ev = (id: string, grade: Evidence['grade'], anchors?: string[]): Evidence => ({ id, tool: 'google-search', label: id, grade, reason: id, anchors })

let n = 0
export const clip = (anchor: string | null): Clip => ({ id: ++n, at: 0, anchor, source: { title: 'test' }, lines: [], ratio: 1 })

/** Pula spraw z podanymi werdyktami, trudnościami i haczykami. */
export const pool = (spec: [Verdict, Difficulty, string][]): Case[] =>
  spec.map(([v, d, tag], i) => fakeCase(`s${i}`, { correctVerdict: v, difficulty: d, tags: [tag] }))

/** Powtarzalny generator liczb losowych (mulberry32). */
export function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
