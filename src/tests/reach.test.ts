import { describe, expect, it } from 'vitest'
import { anchorsOf, CASES } from '../data/cases'
import { webForCase } from '../data/web'
import { crawl } from './crawl'

/** Dowody, których gracz nie „znajduje”, tylko wylicza albo ustawia w narzędziu. */
const byHand = (c: string, a: string) => {
  const w = webForCase(c)
  return w.handmade.includes(a)
}

describe('osiągalność dowodów', () => {
  for (const c of CASES) {
    it(`${c.id}: każdy dowód da się znaleźć, zaczynając od zgłoszenia`, () => {
      const found = crawl(c)
      const lost = c.evidence.filter((e) => !anchorsOf(e).some((a) => found.has(a) || byHand(c.id, a))).map((e) => `${e.grade}: ${e.id}`)
      expect(lost).toEqual([])
    })
  }
})
