import { describe, expect, it } from 'vitest'
import { CASES } from '../data/cases'
import { MAX_SCAMS, pickShift, shiftProblems } from '../game/state'
import type { Case } from '../game/types'
import { fakeCase, pool, seeded } from './fake'

/** Pula podobna do docelowej: dużo Oszustw, mało Satyr, powtarzające się haczyki, jedna para wykluczeń. */
const big: Case[] = [
  ...pool([
    ['oszustwo', 1, 'domena'], ['oszustwo', 2, 'sms'], ['oszustwo', 2, 'mail'], ['oszustwo', 3, 'qr'], ['oszustwo', 1, 'sklep'],
    ['oszustwo', 2, 'domena'], ['prawda', 1, 'instytucja'], ['prawda', 2, 'zdjecie'], ['prawda', 3, 'dane'], ['prawda', 1, 'mapa'],
    ['manipulacja', 1, 'zdjecie'], ['manipulacja', 2, 'wykres'], ['manipulacja', 3, 'cytat'], ['falsz', 2, 'zrzut'],
    ['satyra', 1, 'satyra'], ['niepotwierdzone', 3, 'wideo'], ['manipulacja', 2, 'data'], ['prawda', 2, 'echo'],
  ]),
  fakeCase('bomba', { correctVerdict: 'prawda', difficulty: 2, tags: ['ewakuacja'], excludeWith: ['powodz'] }),
  fakeCase('powodz', { correctVerdict: 'manipulacja', difficulty: 1, tags: ['kontekst'] }),
]

describe('losowanie zmiany', () => {
  it('każda zmiana spełnia wszystkie zasady (300 losowań z ustalonym rand)', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const ids = pickShift(big, 6, 0.3, seeded(seed))
      const shift = ids.map((id) => big.find((c) => c.id === id)!)
      expect(new Set(ids).size, `ziarno ${seed}`).toBe(6)
      expect(shiftProblems(shift, big), `ziarno ${seed}: ${ids}`).toEqual([])
      expect(shift.filter((c) => c.correctVerdict === 'oszustwo').length).toBeLessThanOrEqual(MAX_SCAMS)
      expect(shift[0].difficulty).toBe(1)
      expect(ids.includes('bomba') && ids.includes('powodz')).toBe(false)
    }
  })

  it('różne ziarna dają różne zmiany', () => {
    const all = new Set(Array.from({ length: 20 }, (_, i) => pickShift(big, 6, 0.3, seeded(i + 1)).join()))
    expect(all.size).toBeGreaterThan(5)
  })

  it('w małej puli zasady ustępują, a losowanie się nie zawiesza', () => {
    const small = pool([
      ['oszustwo', 2, 'domena'], ['oszustwo', 2, 'domena'], ['oszustwo', 3, 'domena'], ['oszustwo', 3, 'sms'],
    ])
    for (let seed = 1; seed <= 50; seed++) {
      const ids = pickShift(small, 6, 0.3, seeded(seed))
      expect(ids).toHaveLength(4)
      expect(new Set(ids).size).toBe(4)
    }
  })

  it('haczyki ustępują przed limitem Oszustw', () => {
    // 3 Oszustwa i 3 inne sprawy z jednym haczykiem: da się zachować limit Oszustw tylko kosztem haczyków
    const p = pool([
      ['oszustwo', 1, 'a'], ['oszustwo', 1, 'b'], ['oszustwo', 1, 'c'], ['falsz', 1, 'x'], ['falsz', 2, 'x'], ['satyra', 2, 'x'],
    ])
    for (let seed = 1; seed <= 30; seed++) {
      const ids = pickShift(p, 5, 0.3, seeded(seed))
      const shift = ids.map((id) => p.find((c) => c.id === id)!)
      expect(shift.filter((c) => c.correctVerdict === 'oszustwo').length).toBe(2)
    }
  })

  it('prawdziwa pula daje zmianę zgodną z zasadami, od łatwej', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const ids = pickShift(CASES, 6, 0.3, seeded(seed))
      const shift = ids.map((id) => CASES.find((c) => c.id === id)!)
      expect(ids).toHaveLength(Math.min(6, CASES.length))
      expect(shiftProblems(shift, CASES), `ziarno ${seed}: ${ids}`).toEqual([])
    }
  })
})
