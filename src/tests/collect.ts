import { ART_ANCHORS } from '../data/artAnchors'
import type { WebBlock, WebContent } from '../data/web/types'
import type { ArtId, Case } from '../game/types'

const vals = (o: object | undefined): string[] => Object.values(o ?? {}).filter((a): a is string => typeof a === 'string')

/** Kotwice i ilustracje w blokach (także w wierszach tabel i klatkach nagrań). */
export function inBlocks(blocks: WebBlock[]): { anchors: string[]; arts: ArtId[] } {
  const anchors: string[] = []
  const arts: ArtId[] = []
  for (const b of blocks) {
    if (b.anchor) anchors.push(b.anchor)
    if (b.t === 'table') anchors.push(...vals(b.anchors))
    if (b.t === 'img') arts.push(b.art)
    if (b.t === 'video') {
      for (const f of b.frames) {
        arts.push(f.art)
        if (f.anchor) anchors.push(f.anchor)
      }
    }
  }
  return { anchors, arts }
}

/** Wszystkie bloki treści: strony, kopie w archiwum, rejestry, maile z załącznikami. */
const allBlocks = (c: WebContent): WebBlock[] => [
  ...(c.pages ?? []).flatMap((p) => p.blocks),
  ...(c.archive ?? []).flatMap((a) => a.snapshots.flatMap((s) => s.blocks)),
  ...(c.records ?? []).flatMap((r) => r.blocks),
  ...(c.mails ?? []).flatMap((m) => [...m.body, ...(m.attachments ?? []).flatMap((a) => a.blocks)]),
]

/** Ilustracje, które widać w treści (strony, kopie w archiwum, Lens, TinEye, Street View, rozmowy). */
export function artsIn(content: WebContent[]): Set<ArtId> {
  const out = new Set<ArtId>()
  for (const c of content) {
    inBlocks(allBlocks(c)).arts.forEach((a) => out.add(a))
    for (const art of Object.keys({ ...c.lens, ...c.tineye }) as ArtId[]) out.add(art)
    for (const p of c.places ?? []) if (p.street) out.add(p.street.art)
    for (const t of c.threads ?? []) for (const m of t.messages) if (m.image) out.add(m.image.art)
  }
  return out
}

/** Wszystkie kotwice, które treść internetu może pokazać na ekranie. */
export function anchorsIn(content: WebContent[]): Set<string> {
  const out = new Set<string>()
  const add = (a: string | undefined) => a && out.add(a)
  for (const c of content) {
    c.results?.forEach((r) => add(r.anchor))
    c.pages?.forEach((p) => {
      add(p.addressAnchor)
      add(p.lockAnchor)
    })
    inBlocks(allBlocks(c)).anchors.forEach(add)
    c.archive?.forEach((a) => add(a.anchor))
    c.whois?.forEach((w) => vals(w.anchors).forEach(add))
    c.profiles?.forEach((p) => {
      add(p.bioAnchor)
      p.about.forEach((a) => add(a.anchor))
      p.posts.forEach((x) => add(x.anchor))
    })
    Object.values(c.lens ?? {}).forEach((list) => list?.forEach((m) => add(m.anchor)))
    Object.values(c.tineye ?? {}).forEach((list) => list?.forEach((m) => add(m.anchor)))
    c.datasets?.forEach((d) => vals(d.anchors).forEach(add))
    c.absences?.forEach((a) => add(a.anchor))
    c.places?.forEach((p) => {
      add(p.anchor)
      add(p.street?.anchor)
      p.reviews?.forEach((r) => add(r.anchor))
    })
    c.images?.forEach((i) => vals(i.anchors).forEach(add))
    c.mails?.forEach((m) => {
      add(m.fromAnchor)
      m.headers?.forEach((h) => add(h.anchor))
    })
    c.threads?.forEach((t) => {
      t.info?.forEach((i) => add(i.anchor))
      t.messages.forEach((m) => add(m.anchor))
    })
    Object.values(c.ai ?? {}).forEach((x) => add(x?.anchor))
    Object.values(c.qr ?? {}).forEach((x) => add(x?.anchor))
    c.calc?.forEach((x) => add(x.anchor))
    c.sun?.forEach((x) => add(x.anchor))
  }
  for (const art of artsIn(content)) ART_ANCHORS[art]?.forEach((a) => add(a.anchor))
  return out
}

/** Kotwice samego zgłoszenia: pola metadanych załącznika i obszary jego ilustracji. */
export function caseAnchors(c: Case): Set<string> {
  const img = c.material.image
  const out = new Set<string>(vals(img?.anchors))
  if (img) ART_ANCHORS[img.art]?.forEach((a) => out.add(a.anchor))
  return out
}
