/** Działanie Kalkulatora: jak w Windows w trybie standardowym (kolejne działania liczą się od lewej). */
export type Op = '+' | '−' | '×' | '÷'
export type Calc = {
  /** to, co widać na wyświetlaczu */
  shown: string
  acc: number | null
  op: Op | null
  /** następna cyfra zaczyna nową liczbę */
  fresh: boolean
  /** wiersz nad wyświetlaczem, np. „486 ÷ 4 =” */
  line: string
}

export const EMPTY: Calc = { shown: '0', acc: null, op: null, fresh: true, line: '' }

export const toNumber = (s: string) => Number(s.replace(/\s/g, '').replace(',', '.'))
const format = (n: number) => (Number.isFinite(n) ? String(Number(n.toPrecision(12))).replace('.', ',') : 'Nie można dzielić przez zero')

const apply = (a: number, op: Op, b: number) => (op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b)

export function press(c: Calc, key: string): Calc {
  if (key === 'C') return EMPTY
  if (!/^-?[\d,]+(e[+-]?\d+)?$/.test(c.shown)) return key >= '0' && key <= '9' ? { ...EMPTY, shown: key, fresh: false } : EMPTY
  if (/^\d$/.test(key)) {
    if (c.fresh || c.shown === '0') return { ...c, shown: key, fresh: false, line: c.op ? c.line : '' }
    return c.shown.replace(/\D/g, '').length >= 14 ? c : { ...c, shown: c.shown + key }
  }
  if (key === ',') return c.fresh ? { ...c, shown: '0,', fresh: false } : c.shown.includes(',') ? c : { ...c, shown: `${c.shown},` }
  if (key === '⌫') return c.fresh ? c : { ...c, shown: c.shown.length > 1 ? c.shown.slice(0, -1) : '0' }
  if (key === '±') return { ...c, shown: c.shown.startsWith('-') ? c.shown.slice(1) : c.shown === '0' ? '0' : `-${c.shown}` }
  const value = toNumber(c.shown)
  if (key === '%') return { ...c, shown: format(c.acc !== null && (c.op === '+' || c.op === '−') ? (c.acc * value) / 100 : value / 100), fresh: true }
  if (key === '=') {
    if (c.op === null || c.acc === null) return { ...c, fresh: true }
    return { shown: format(apply(c.acc, c.op, value)), acc: null, op: null, fresh: true, line: `${format(c.acc)} ${c.op} ${format(value)} =` }
  }
  const op = key as Op
  // zmiana działania zaraz po wyborze poprzedniego
  if (c.op && c.fresh && c.acc !== null) return { ...c, op, line: `${format(c.acc)} ${op}` }
  const acc = c.op && c.acc !== null ? apply(c.acc, c.op, value) : value
  return { shown: format(acc), acc, op, fresh: true, line: `${format(acc)} ${op}` }
}
