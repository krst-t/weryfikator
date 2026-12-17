import { useState, type DragEvent } from 'react'
import { CASE_BY_ID } from '../../data/cases'
import { EvidenceChip } from '../../game/EvidenceChip'
import { currentCaseId, EVIDENCE_MIME, MAX_ATTACHED, useGame, VERDICTS } from '../../game/state'
import type { Verdict } from '../../game/types'
import { useShares } from '../../game/useShares'

const fmtLeft = (ms: number) => {
  const s = Math.ceil(Math.abs(ms) / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** Panel sprawy w toku: wirusowość, dołączone dowody i formularz werdyktu. */
export function CasePanel() {
  const game = useGame()
  const id = currentCaseId(game)
  const p = id ? game.progress[id] : undefined

  if (game.finished) {
    return (
      <section className="case-panel">
        <div className="case-empty">Zmiana zakończona. Podsumowanie znajdziesz w rozmowie.</div>
      </section>
    )
  }
  if (!id || !p) {
    return (
      <section className="case-panel">
        <div className="case-empty">Czekasz na pierwsze zgłoszenie od szefowej.</div>
      </section>
    )
  }
  // klucz: nowa sprawa = czysty formularz
  return <ActiveCase key={id} caseId={id} />
}

function ActiveCase({ caseId }: { caseId: string }) {
  const game = useGame()
  const c = CASE_BY_ID[caseId]
  const p = game.progress[caseId]
  const shares = useShares(caseId)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [over, setOver] = useState(false)
  const sent = p.result !== undefined
  const limit = c.timeLimitSec * 1000
  const elapsed = sent ? p.result!.elapsedMs : game.clock - p.startedAt
  const left = limit - elapsed
  const full = p.attached.length >= MAX_ATTACHED

  const accepts = (e: DragEvent) => !sent && e.dataTransfer.types.includes(EVIDENCE_MIME)

  return (
    <section
      className={`case-panel${over ? ' drop-over' : ''}`}
      onDragOver={(e) => {
        if (!accepts(e)) return
        e.preventDefault()
        e.dataTransfer.dropEffect = full ? 'none' : 'copy'
        setOver(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false)
      }}
      onDrop={(e) => {
        setOver(false)
        if (!accepts(e)) return
        e.preventDefault()
        game.attach(e.dataTransfer.getData(EVIDENCE_MIME))
      }}
    >
      <div className="case-head">
        <span className="case-num">
          Sprawa {game.current + 1} z {game.shift.length}
        </span>
        <h2>{c.title}</h2>
      </div>

      <div className={`case-viral${left < 0 ? ' late' : left < limit / 4 ? ' soon' : ''}`}>
        <div className="case-viral-row">
          <span>Udostępnienia</span>
          <b>{shares.toLocaleString('pl-PL')}</b>
        </div>
        <div className="case-timebar">
          <span style={{ width: `${Math.max(0, Math.min(1, left / limit)) * 100}%` }} />
        </div>
        <div className="case-viral-row small">
          {sent ? (
            <span>Werdykt wysłany po {fmtLeft(elapsed)}</span>
          ) : left >= 0 ? (
            <span>Do publikacji sprostowania: {fmtLeft(left)}</span>
          ) : (
            <span>Spóźniasz się o {fmtLeft(left)}, materiał rozchodzi się dalej</span>
          )}
        </div>
      </div>

      <div className="case-section">
        <h3>
          Dowody <span>{p.attached.length}/{MAX_ATTACHED}</span>
        </h3>
        <div className={`case-drop${p.attached.length ? '' : ' empty'}`}>
          {p.attached.map((ev) =>
            sent ? (
              <EvidenceChip key={ev} id={ev} mode="sent" />
            ) : (
              <EvidenceChip key={ev} id={ev} mode="attached" onRemove={() => game.detach(ev)} />
            ),
          )}
          {!sent && !full && (
            <p className="case-drop-hint">
              Przeciągnij tutaj dowody znalezione w narzędziach (Edge, Eksplorator plików). Wybierz najważniejsze, najwyżej {MAX_ATTACHED}.
            </p>
          )}
        </div>
        {import.meta.env.DEV && !sent && <DevEvidence caseId={caseId} />}
      </div>

      <div className="case-section">
        <h3>Werdykt</h3>
        <div className="case-verdicts" role="radiogroup" aria-label="Werdykt">
          {VERDICTS.map((v) => {
            const checked = (sent ? p.result!.verdict : verdict) === v.id
            return (
              <button
                key={v.id}
                role="radio"
                aria-checked={checked}
                disabled={sent}
                className={`case-verdict v-${v.id}${checked ? ' checked' : ''}`}
                onClick={() => setVerdict(v.id)}
              >
                <b>{v.label}</b>
                <span>{v.hint}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="case-actions">
        {sent ? (
          <p className="case-sent">Werdykt wysłany. Poczekaj na odpowiedź szefowej.</p>
        ) : (
          <>
            {verdict && p.attached.length === 0 && <p className="case-warn">Nie dołączono żadnego dowodu.</p>}
            <button className="case-send" disabled={!verdict} onClick={() => verdict && game.submit(verdict)}>
              Wyślij werdykt
            </button>
          </>
        )}
      </div>
    </section>
  )
}

/**
 * Tylko w trybie deweloperskim: wszystkie dowody sprawy do przeciągnięcia.
 * Zastępują narzędzia (Edge, Eksplorator), dopóki ich nie ma.
 */
function DevEvidence({ caseId }: { caseId: string }) {
  const c = CASE_BY_ID[caseId]
  return (
    <details className="case-dev">
      <summary>Tryb deweloperski: dowody tej sprawy</summary>
      <div className="evidence-list">
        {c.evidence.map((e) => (
          <EvidenceChip key={e.id} id={e.id} mode="source" />
        ))}
      </div>
    </details>
  )
}
