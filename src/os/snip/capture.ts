import { ART_SIZE } from '../../data/artSize'
import type { ArtId, Clip } from '../../game/types'

/**
 * Odczyt wycinka ekranu: tekst, fragment ilustracji, źródło i kotwica dowodu.
 * Wszystko liczymy z DOM w chwili wycięcia, więc działa w każdym oknie bez zmian w aplikacjach.
 */

export type Box = { x: number; y: number; w: number; h: number }
export type CapturedClip = Omit<Clip, 'id' | 'at'>

/** Kotwica liczy się, gdy zajmuje co najmniej tyle wycinka (wycięcie całego ekranu niczego nie wskazuje)... */
const MIN_SHARE_OF_SNIP = 0.25
/** ...i gdy wycinek obejmuje co najmniej tyle widocznej kotwicy... */
const MIN_SHARE_OF_ANCHOR = 0.5
/** ...albo prawie cały wycinek leży w kotwicy (gracz wyciął kluczowe zdanie z dłuższego akapitu). */
const INSIDE_ANCHOR = 0.6
/** ilustrację dołączamy, jeśli zajmuje co najmniej tyle wycinka */
const MIN_ART_SHARE = 0.15
const MAX_LINES = 40

const area = (b: Box) => Math.max(0, b.w) * Math.max(0, b.h)
const toBox = (r: DOMRect): Box => ({ x: r.left, y: r.top, w: r.width, h: r.height })
const empty = (b: Box) => b.w <= 0 || b.h <= 0

function intersect(a: Box, b: Box): Box {
  const x = Math.max(a.x, b.x)
  const y = Math.max(a.y, b.y)
  return { x, y, w: Math.min(a.x + a.w, b.x + b.w) - x, h: Math.min(a.y + a.h, b.y + b.h) - y }
}

/** Część elementu, której nie ucina przewijany rodzic ani krawędź ekranu. */
function visibleBox(el: Element): Box {
  let b = toBox(el.getBoundingClientRect())
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const s = getComputedStyle(p)
    if (s.overflowX !== 'visible' || s.overflowY !== 'visible') b = intersect(b, toBox(p.getBoundingClientRect()))
  }
  return intersect(b, { x: 0, y: 0, w: innerWidth, h: innerHeight })
}

/** Czy w tym punkcie ekranu widać element (a nie np. okno, które go przykrywa). */
function shownAt(el: Element, x: number, y: number): boolean {
  // kotwica obszaru na ilustracji ma pointer-events: none, więc elementFromPoint jej nie zwróci: badamy cały rysunek
  if (el instanceof SVGElement && el.ownerSVGElement) el = el.ownerSVGElement
  const top = document.elementFromPoint(x, y)
  // element z pointer-events: none przepuszcza trafienie do rodzica, a i tak go widać
  return !!top && (el.contains(top) || top.contains(el))
}

/** Jaka część obszaru jest widoczna (próbki w siatce 3 × 3). */
function shownShare(el: Element, b: Box): number {
  let hits = 0
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (shownAt(el, b.x + (b.w * (i + 0.5)) / 3, b.y + (b.h * (j + 0.5)) / 3)) hits++
    }
  }
  return hits / 9
}

/**
 * Kotwica, w którą trafił wycinek. Jeśli wycinek obejmuje dwie różne kotwice, jest zbyt ogólny
 * i niczego nie wskazuje (gracz ma wybrać konkretny fragment, a nie wyciąć wszystko naraz).
 */
function findAnchor(snip: Box): string | null {
  const snipArea = area(snip)
  const hits = new Set<string>()
  for (const el of document.querySelectorAll<HTMLElement | SVGElement>('[data-anchor]')) {
    const id = el.dataset.anchor
    if (!id) continue
    const vis = visibleBox(el)
    if (empty(vis)) continue
    const inter = intersect(vis, snip)
    if (empty(inter)) continue
    const shown = area(inter) * shownShare(el, inter)
    const total = area(vis) * shownShare(el, vis)
    if (shown < MIN_SHARE_OF_SNIP * snipArea) continue
    if (shown >= MIN_SHARE_OF_ANCHOR * total || shown >= INSIDE_ANCHOR * snipArea) hits.add(id)
  }
  return hits.size === 1 ? [...hits][0] : null
}

type Word = { text: string; x: number; cy: number; h: number }

const overlaps = (r: DOMRect, b: Box) => r.right > b.x && r.left < b.x + b.w && r.bottom > b.y && r.top < b.y + b.h
const inside = (x: number, y: number, b: Box) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h

/** Widoczne słowa, których środek leży w wycinku, złożone w wiersze. */
function captureLines(snip: Box): string[] {
  const words: Word[] = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (n.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT
      const el = n as Element
      // dekoracje (litery w awatarach i ikonach) nie są treścią wycinka
      if (el.hasAttribute('data-snip-ignore') || el.getAttribute('aria-hidden') === 'true' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE')
        return NodeFilter.FILTER_REJECT
      const r = el.getBoundingClientRect()
      // element bez wymiarów (np. display: contents) może mieć dzieci, które je mają
      if (r.width === 0 && r.height === 0) return NodeFilter.FILTER_SKIP
      return overlaps(r, snip) ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_REJECT
    },
  })
  const range = document.createRange()
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const parent = n.parentElement
    const text = n.textContent ?? ''
    if (!parent || !text.trim()) continue
    for (const m of text.matchAll(/\S+/g)) {
      range.setStart(n, m.index)
      range.setEnd(n, m.index + m[0].length)
      const r = range.getClientRects()[0]
      if (!r) continue
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      if (inside(cx, cy, snip) && shownAt(parent, cx, cy)) words.push({ text: m[0], x: r.left, cy, h: r.height })
    }
  }
  // pola tekstowe (np. pasek adresu) nie mają węzłów tekstu
  for (const el of document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')) {
    if (!el.value || (el instanceof HTMLInputElement && !['text', 'search', 'url', ''].includes(el.type))) continue
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    if (inside(r.left + 8, cy, snip) && shownAt(el, cx, cy)) words.push({ text: el.value, x: r.left, cy, h: r.height / 2 })
  }

  words.sort((a, b) => a.cy - b.cy || a.x - b.x)
  const lines: Word[][] = []
  for (const w of words) {
    const line = lines.at(-1)
    if (line && Math.abs(line[0].cy - w.cy) < Math.min(line[0].h, w.h) / 2) line.push(w)
    else lines.push([w])
  }
  return lines.slice(0, MAX_LINES).map((l) =>
    l
      .sort((a, b) => a.x - b.x)
      .map((w) => w.text)
      .join(' '),
  )
}

/** Fragment ilustracji SVG (src/data/art.tsx), który zajmuje największą część wycinka. */
function captureArt(snip: Box): Clip['art'] {
  let best: { svg: SVGSVGElement; inter: Box; shown: number } | null = null
  for (const svg of document.querySelectorAll<SVGSVGElement>('svg[data-art]')) {
    const inter = intersect(visibleBox(svg), snip)
    if (empty(inter)) continue
    const shown = area(inter) * shownShare(svg, inter)
    if (!best || shown > best.shown) best = { svg, inter, shown }
  }
  if (!best || best.shown < MIN_ART_SHARE * area(snip)) return undefined
  const m = best.svg.getScreenCTM()?.inverse()
  if (!m) return undefined
  const { x, y, w, h } = best.inter
  const a = new DOMPoint(x, y).matrixTransform(m)
  const b = new DOMPoint(x + w, y + h).matrixTransform(m)
  const clamp = (v: number, max: number) => Math.round(Math.max(0, Math.min(max, v)) * 10) / 10
  const x0 = clamp(a.x, ART_SIZE.w)
  const y0 = clamp(a.y, ART_SIZE.h)
  const box: [number, number, number, number] = [x0, y0, clamp(b.x, ART_SIZE.w) - x0, clamp(b.y, ART_SIZE.h) - y0]
  if (box[2] <= 0 || box[3] <= 0) return undefined
  return { id: best.svg.dataset.art as ArtId, box }
}

/** Okno pod środkiem wycinka i adres strony, jeśli to Edge. */
function captureSource(snip: Box): Clip['source'] {
  const top = document.elementFromPoint(snip.x + snip.w / 2, snip.y + snip.h / 2)
  const win = top?.closest('section.window')
  const title = win?.getAttribute('aria-label') ?? (top?.closest('.taskbar') ? 'Pasek zadań' : 'Pulpit')
  const url = top?.closest<HTMLElement>('[data-url]')?.dataset.url
  return url ? { title, url } : { title }
}

/**
 * Wycinek z obszaru ekranu. Wywołuj, gdy nakładka Wycinania jest już niewidoczna
 * (visibility: hidden), bo inaczej przykrywa wszystko, co sprawdzamy.
 */
export function captureClip(snip: Box): CapturedClip {
  return {
    anchor: findAnchor(snip),
    source: captureSource(snip),
    lines: captureLines(snip),
    art: captureArt(snip),
    ratio: Math.round((snip.w / snip.h) * 100) / 100,
  }
}
