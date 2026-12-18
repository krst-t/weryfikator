import { ART_ANCHORS } from '../data/artAnchors'
import type { WebBlock, WebContent } from '../data/web/types'
import type { ArtId, Case } from '../game/types'

/** Kotwice w blokach strony. */
const blockAnchors = (blocks: WebBlock[]) => blocks.flatMap((b) => (b.anchor ? [b.anchor] : []))

/** Ilustracje, które widać w treści (strony, kopie w archiwum, Lens, TinEye, Street View). */
export function artsIn(content: WebContent[]): Set<ArtId> {
  const out = new Set<ArtId>()
  for (const c of content) {
    for (const p of c.pages ?? []) for (const b of p.blocks) if (b.t === 'img') out.add(b.art)
    for (const a of c.archive ?? []) for (const s of a.snapshots) for (const b of s.blocks) if (b.t === 'img') out.add(b.art)
    for (const art of Object.keys({ ...c.lens, ...c.tineye }) as ArtId[]) out.add(art)
    for (const p of c.places ?? []) if (p.street) out.add(p.street.art)
  }
  return out
}

/** Wszystkie kotwice, które treść internetu może pokazać na ekranie. */
export function anchorsIn(content: WebContent[]): Set<string> {
  const out = new Set<string>()
  const add = (a: string | undefined) => a && out.add(a)
  for (const c of content) {
    c.results?.forEach((r) => add(r.anchor))
    c.pages?.forEach((p) => blockAnchors(p.blocks).forEach(add))
    c.archive?.forEach((a) => {
      add(a.anchor)
      a.snapshots.forEach((s) => blockAnchors(s.blocks).forEach(add))
    })
    c.whois?.forEach((w) => Object.values(w.anchors ?? {}).forEach(add))
    c.profiles?.forEach((p) => {
      add(p.bioAnchor)
      p.about.forEach((a) => add(a.anchor))
      p.posts.forEach((x) => add(x.anchor))
    })
    Object.values(c.lens ?? {}).forEach((list) => list?.forEach((m) => add(m.anchor)))
    Object.values(c.tineye ?? {}).forEach((list) => list?.forEach((m) => add(m.anchor)))
    c.datasets?.forEach((d) => Object.values(d.anchors ?? {}).forEach(add))
    c.absences?.forEach((a) => add(a.anchor))
    c.places?.forEach((p) => {
      add(p.anchor)
      add(p.street?.anchor)
    })
    c.images?.forEach((i) => Object.values(i.anchors ?? {}).forEach(add))
  }
  for (const art of artsIn(content)) ART_ANCHORS[art]?.forEach((a) => add(a.anchor))
  return out
}

/** Kotwice samego zgłoszenia: pola metadanych załącznika i obszary jego ilustracji. */
export function caseAnchors(c: Case): Set<string> {
  const img = c.material.image
  const out = new Set<string>(Object.values(img?.anchors ?? {}).filter((a): a is string => !!a))
  if (img) ART_ANCHORS[img.art]?.forEach((a) => out.add(a.anchor))
  return out
}
