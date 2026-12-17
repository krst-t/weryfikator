import { useEffect } from 'react'
import { EVIDENCE_BY_ID } from '../data/cases'
import { CloseGlyph } from '../os/icons'
import { EVIDENCE_MIME, TOOL_NAMES, useGame } from './state'

type Props =
  /** w narzędziu: dowód do przeciągnięcia do komunikatora (Enter dołącza go od razu) */
  | { id: string; mode: 'source' }
  /** dołączony do sprawy, z przyciskiem usunięcia */
  | { id: string; mode: 'attached'; onRemove: () => void }
  /** w wysłanym werdykcie; `judged` pokazuje, czy dowód był trafny */
  | { id: string; mode: 'sent'; judged?: boolean }

/** Dowód: opis i narzędzie, którym go znaleziono. Narzędzia (Edge, Eksplorator) pokazują go jako `source`. */
export function EvidenceChip(props: Props) {
  const { discover, attach } = useGame()
  const e = EVIDENCE_BY_ID[props.id]
  const source = props.mode === 'source'

  // dowód pokazany w narzędziu gracz już „zna”
  useEffect(() => {
    if (source) discover(props.id)
  }, [source, props.id, discover])

  if (!e) return null
  const judged = props.mode === 'sent' && props.judged
  return (
    <div
      className={`evidence-chip ${props.mode}${judged ? (e.relevant ? ' good' : ' bad') : ''}`}
      draggable={source}
      tabIndex={source ? 0 : undefined}
      title={source ? 'Przeciągnij do panelu sprawy w Komunikatorze redakcji (albo naciśnij Enter)' : undefined}
      onDragStart={(ev) => {
        ev.dataTransfer.setData(EVIDENCE_MIME, e.id)
        ev.dataTransfer.setData('text/plain', e.label)
        ev.dataTransfer.effectAllowed = 'copy'
      }}
      onKeyDown={(ev) => source && ev.key === 'Enter' && attach(e.id)}
    >
      <span className="evidence-tool">{TOOL_NAMES[e.tool]}</span>
      <span className="evidence-label">{e.label}</span>
      {judged && <span className="evidence-judge">{e.relevant ? 'trafny dowód' : 'fałszywy trop'}</span>}
      {props.mode === 'attached' && (
        <button className="evidence-remove" title="Usuń z werdyktu" aria-label="Usuń z werdyktu" onClick={props.onRemove}>
          <CloseGlyph size={10} />
        </button>
      )}
    </div>
  )
}
