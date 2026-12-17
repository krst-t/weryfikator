import { useEffect, type ReactNode } from 'react'
import { EVIDENCE_BY_ID } from '../data/cases'
import { currentCaseId, EVIDENCE_MIME, useGame } from './state'
import './evidence.css'

type Props = {
  /** id dowodu; bez id fragment jest zwykłą treścią */
  evidence?: string
  className?: string
  children: ReactNode
}

/**
 * Fragment strony albo wyniku, który jest dowodem w sprawie w toku: można go przeciągnąć
 * do panelu sprawy w Komunikatorze (albo zaznaczyć i nacisnąć Enter). Dowody innych spraw
 * wyglądają jak zwykła treść, żeby nic nie zdradzały.
 */
export function EvidenceMark({ evidence, className = '', children }: Props) {
  const game = useGame()
  const e = evidence ? EVIDENCE_BY_ID[evidence] : undefined
  const progress = e && currentCaseId(game) === e.caseId ? game.progress[e.caseId] : undefined
  const live = !!e && !!progress && !progress.result
  const attached = live && progress.attached.includes(e.id)
  const { discover, attach } = game

  // to, co gracz zobaczył w narzędziu, liczy się jako znalezione
  useEffect(() => {
    if (live) discover(e.id)
  }, [live, e, discover])

  if (!live) return <div className={className}>{children}</div>
  return (
    <div
      className={`${className} evidence-mark${attached ? ' attached' : ''}`}
      draggable
      tabIndex={0}
      title="Przeciągnij do panelu sprawy w Komunikatorze redakcji (albo naciśnij Enter)"
      onDragStart={(ev) => {
        ev.stopPropagation()
        ev.dataTransfer.setData(EVIDENCE_MIME, e.id)
        ev.dataTransfer.setData('text/plain', e.label)
        ev.dataTransfer.effectAllowed = 'copy'
      }}
      onKeyDown={(ev) => {
        if (ev.key === 'Enter' && ev.target === ev.currentTarget) attach(e.id)
      }}
    >
      {children}
      <span className="evidence-mark-badge">{attached ? 'Dołączono do sprawy' : 'Przeciągnij jako dowód'}</span>
    </div>
  )
}
