import { describe, expect, it } from 'vitest'
import { EMPTY, press } from '../apps/calculator/calc'
import { sunPosition } from '../apps/edge/sun'
import { CASES } from '../data/cases'
import { type GameState, TOOL_NAMES } from '../game/state'
import { addShift, NO_CAREER, rankOf } from '../game/save'

const calc = (keys: string) => keys.split(' ').reduce(press, EMPTY)

describe('Kalkulator', () => {
  it('liczy kolejno od lewej, jak w Windows', () => {
    expect(calc('4 8 6 ÷ 4 =').shown).toBe('121,5')
    expect(calc('4 0 ÷ 5 × 9 5 ÷ 6 0 =').shown).toBe('12,6666666667')
    expect(calc('4 − 1 ÷ 1 × 1 0 0 =').shown).toBe('300')
  })
  it('zmiana działania, przecinek, cofanie i dzielenie przez zero', () => {
    expect(calc('5 + × 3 =').shown).toBe('15')
    expect(calc('0 , 1 + 0 , 2 =').shown).toBe('0,3')
    expect(calc('1 2 3 ⌫ =').shown).toBe('12')
    expect(calc('5 ÷ 0 =').shown).toBe('Nie można dzielić przez zero')
    expect(calc('5 ÷ 0 = 7').shown).toBe('7')
  })
})

describe('SunCalc', () => {
  it('w grudniu o 8 rano Słońce jest tuż nad horyzontem, a w czerwcowe popołudnie wysoko', () => {
    expect(sunPosition('2026-12-17', 8).altitude).toBeLessThan(4)
    expect(sunPosition('2022-06-10', 17).altitude).toBeGreaterThan(20)
  })
})

describe('kariera', () => {
  it('zapamiętuje widziane sprawy bez powtórzeń i podaje stopień', () => {
    const s = { shift: ['a', 'b'], progress: {}, score: 50 } as unknown as GameState
    const once = addShift(NO_CAREER, s)
    const twice = addShift(once, s)
    expect(once.shifts).toBe(1)
    expect(twice.shifts).toBe(2)
    expect(twice.seen).toEqual(['a', 'b'])
    expect(rankOf(0)).toBeTruthy()
  })
})

describe('nazwa narzędzia przy dowodzie (gracz widzi ją po werdykcie)', () => {
  it('zgadza się z miejscem kotwicy', () => {
    const PREFIX: Record<string, string[]> = { obraz: ['observation'], lens: ['google-lens'], tineye: ['tineye', 'google-lens'], whois: ['whois'], wayback: ['wayback-machine'], exif: ['file-properties'], dane: ['public-data'], streetview: ['google-maps'], mapy: ['google-maps'], kalkulator: ['calculator'], suncalc: ['suncalc'], wideo: ['video'], ai: ['ai-detector'], qr: ['qr'], mail: ['mail'] }
    const wrong: string[] = []
    for (const c of CASES)
      for (const e of c.evidence) {
        expect(TOOL_NAMES[e.tool], e.id).toBeTruthy()
        const allowed = (e.anchors ?? []).map((a) => PREFIX[a.split(':')[0]])
        if (allowed.length && allowed.every(Boolean) && !allowed.some((t) => t.includes(e.tool))) wrong.push(`${e.id}: ${e.tool}`)
      }
    expect(wrong).toEqual([])
  })
})
