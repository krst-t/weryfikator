import { describe, expect, it } from 'vitest'
import { ART_ANCHORS } from '../data/artAnchors'
import { ART_SIZE } from '../data/artSize'
import { anchorsOf, CASES } from '../data/cases'
import { BACKGROUND, CASE_WEB, FILLER } from '../data/web'
import { anchorsIn, caseAnchors } from './collect'

describe('kotwice dowodów', () => {
  for (const c of CASES) {
    it(`${c.id}: każda kotwica dowodu leży w treści sprawy, jej related albo tła`, () => {
      const content = [...BACKGROUND, FILLER, CASE_WEB[c.id], ...(c.related ?? []).map((id) => CASE_WEB[id])].filter(Boolean)
      const visible = new Set([...anchorsIn(content), ...caseAnchors(c)])
      for (const e of c.evidence) for (const a of anchorsOf(e)) expect(visible, `${e.id} → ${a}`).toContain(a)
    })
  }

  it('każda kotwica w danych należy do dowodu jakiejś sprawy (bez literówek i sierot)', () => {
    const used = new Set(CASES.flatMap((c) => c.evidence.flatMap(anchorsOf)))
    const all = new Set([...anchorsIn([...BACKGROUND, FILLER, ...Object.values(CASE_WEB)]), ...CASES.flatMap((c) => [...caseAnchors(c)])])
    for (const list of Object.values(ART_ANCHORS)) list?.forEach((a) => all.add(a.anchor))
    for (const a of all) expect(used, a).toContain(a)
  })

  it('każda sprawa ma swoją treść w internecie', () => {
    for (const c of CASES) expect(CASE_WEB[c.id], c.id).toBeDefined()
  })

  it('kotwice obszarów leżą w granicach rysunku i mają unikalne nazwy', () => {
    const names = new Set<string>()
    for (const list of Object.values(ART_ANCHORS)) {
      for (const { anchor, box } of list ?? []) {
        expect(names.has(anchor), anchor).toBe(false)
        names.add(anchor)
        const [x, y, w, h] = box
        expect(w > 0 && h > 0 && x >= 0 && y >= 0 && x + w <= ART_SIZE.w && y + h <= ART_SIZE.h, anchor).toBe(true)
      }
    }
  })
})
