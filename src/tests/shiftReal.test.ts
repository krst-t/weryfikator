import { expect, it } from 'vitest'
import { CASES } from '../data/cases'
import { freshPool, pickShift, shiftProblems } from '../game/state'
import { seeded } from './fake'

it('kolejne zmiany z prawdziwej puli spełniają wszystkie zasady, a sprawy długo się nie powtarzają', () => {
  const used = new Set<string>()
  const lengths: number[] = []
  for (let seed = 1; seed <= 60; seed++) {
    const rand = seeded(seed)
    let seen: string[] = []
    let shifts = 0
    for (;;) {
      const pool = freshPool(CASES, seen, 6)
      if (shifts && pool.length === CASES.length) break
      const ids = pickShift(pool, 6, 0.3, rand)
      if (!shifts) ids.forEach((id) => used.add(id))
      expect(shiftProblems(ids.map((id) => CASES.find((c) => c.id === id)!), CASES), `ziarno ${seed}, zmiana ${shifts + 1}`).toEqual([])
      seen = [...seen, ...ids]
      shifts++
    }
    lengths.push(shifts)
  }
  expect(Math.min(...lengths)).toBeGreaterThanOrEqual(4)
  expect(used.size).toBe(CASES.length)
})
