import { describe, expect, it } from 'vitest'
import { computeResult, EVIDENCE_POINTS, judgeClips } from '../game/state'
import { clip, ev, fakeCase } from './fake'

const c = fakeCase('p', {
  timeLimitSec: 100,
  evidence: [ev('a', 'trafny', ['kot:a', 'kot:a2']), ev('b', 'trafny'), ev('w', 'slaby'), ev('x', 'bledny')],
})

describe('ocena wycinków', () => {
  it('przypisuje dowód, poziom i oznacza powtórzenia', () => {
    const s = judgeClips(c, [clip('kot:a'), clip('kot:a2'), clip(null), clip('nic')])
    expect(s.map((x) => [x.evidence, x.grade, x.repeat])).toEqual([
      ['a', 'trafny', false],
      ['a', 'trafny', true],
      [null, null, false],
      [null, null, false],
    ])
  })

  it('domyślną kotwicą dowodu jest jego id', () => {
    expect(judgeClips(c, [clip('b')])[0].evidence).toBe('b')
  })
})

describe('punkty', () => {
  it('trafny, słaby i błędny dowód dają wartości z EVIDENCE_POINTS', () => {
    const r = computeResult(c, 'prawda', [clip('kot:a'), clip('w'), clip('x')], 0)
    expect(r.points.evidence).toBe(EVIDENCE_POINTS.good + EVIDENCE_POINTS.weak + EVIDENCE_POINTS.bad)
    expect(EVIDENCE_POINTS).toEqual({ good: 30, weak: 0, bad: -20, badReputation: -3 })
    expect(r.reputation).toBe(EVIDENCE_POINTS.badReputation)
  })

  it('powtórzony dowód liczy się raz, a wycinek bez dowodu daje 0', () => {
    const r = computeResult(c, 'prawda', [clip('kot:a'), clip('kot:a2'), clip(null)], 0)
    expect(r.points.evidence).toBe(EVIDENCE_POINTS.good)
  })

  it('„przydałoby się też” wymienia tylko pominięte trafne dowody', () => {
    expect(computeResult(c, 'prawda', [clip('kot:a')], 0).missed).toEqual(['b'])
  })

  it('zły werdykt nie daje punktów za dowody, a błędny dowód i tak obniża zaufanie', () => {
    const r = computeResult(c, 'falsz', [clip('b'), clip('x')], 0)
    expect(r.points.evidence).toBe(0)
    expect(r.points.total).toBe(0)
    expect(r.reputation).toBe(-15 + EVIDENCE_POINTS.badReputation)
  })

  it('czas: spóźnienie zabiera punkty za czas i zaufanie', () => {
    const r = computeResult(c, 'prawda', [clip('b')], 150_000)
    expect(r.overtime).toBe(true)
    expect(r.points.time).toBe(0)
    expect(r.reputation).toBe(-5)
  })
})
