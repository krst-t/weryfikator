import { describe, expect, it } from 'vitest'
import { CASE_BY_ID, CASES } from '../data/cases'

describe('sprawy', () => {
  it('id spraw i dowodów są unikalne', () => {
    const cases = CASES.map((c) => c.id)
    expect(new Set(cases).size).toBe(cases.length)
    const ev = CASES.flatMap((c) => c.evidence.map((e) => e.id))
    expect(new Set(ev).size).toBe(ev.length)
  })

  it('teza i uzasadnienia dowodów są niepuste', () => {
    for (const c of CASES) {
      expect(c.claim.trim(), c.id).not.toBe('')
      for (const e of c.evidence) expect(e.reason.trim(), e.id).not.toBe('')
    }
  })

  it('related i excludeWith wskazują istniejące sprawy', () => {
    for (const c of CASES) for (const id of [...(c.related ?? []), ...(c.excludeWith ?? [])]) expect(CASE_BY_ID[id], `${c.id} → ${id}`).toBeDefined()
  })

  // zasada 4 z PLAN_SPRAWY.md: 3–4 trafne, 1–2 słabe, co najmniej 2 błędne dowody
  it.skip('każda sprawa ma 3–4 trafne, 1–2 słabe i co najmniej 2 błędne dowody', () => {
    for (const c of CASES) {
      const n = (g: string) => c.evidence.filter((e) => e.grade === g).length
      expect(n('trafny'), `${c.id}: trafne`).toBeGreaterThanOrEqual(3)
      expect(n('trafny'), `${c.id}: trafne`).toBeLessThanOrEqual(4)
      expect(n('slaby'), `${c.id}: słabe`).toBeGreaterThanOrEqual(1)
      expect(n('slaby'), `${c.id}: słabe`).toBeLessThanOrEqual(2)
      expect(n('bledny'), `${c.id}: błędne`).toBeGreaterThanOrEqual(2)
    }
  })
})
