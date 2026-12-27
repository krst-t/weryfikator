import { useState, type DragEvent } from 'react'
import { anchorsOf, CASE_BY_ID } from '../../data/cases'
import { ClipCard } from '../../game/ClipCard'
import { CLIP_MIME, currentCaseId, MAX_ATTACHED, useGame, VERDICTS } from '../../game/state'
import { SnipIcon } from '../../os/icons'
import { useOs } from '../../os/os'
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
        <button className="case-send" onClick={game.newShift}>
          Zacznij następną zmianę
        </button>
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
  const os = useOs()
  // po wysłaniu pokazujemy to, co poszło z werdyktem
  const attached = sent ? p.result!.sent.map((s) => s.clip) : p.attached.map((cid) => p.clips.find((c) => c.id === cid)!)
  const folder = p.clips.filter((c) => !p.attached.includes(c.id))

  const accepts = (e: DragEvent) => !sent && e.dataTransfer.types.includes(CLIP_MIME)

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
        game.attach(Number(e.dataTransfer.getData(CLIP_MIME)))
      }}
    >
      <div className="case-head">
        <span className="case-num">
          Sprawa {game.current + 1} z {game.shift.length}
        </span>
        <h2>{c.title}</h2>
        <p className="case-claim">{c.claim}</p>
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
          Dowody do werdyktu <span>{attached.length}/{MAX_ATTACHED}</span>
        </h3>
        <div className="case-drop">
          {attached.map((clip) => (
            <ClipCard key={clip.id} clip={clip} className="attached">
              {!sent && (
                <div className="clip-actions">
                  <button onClick={() => game.detach(clip.id)}>Odłącz</button>
                </div>
              )}
            </ClipCard>
          ))}
          {!sent && !full && (
            <p className="case-drop-hint">
              {p.clips.length
                ? `Przeciągnij tutaj wycinki z teczki albo kliknij „Dołącz”. Wybierz najważniejsze, najwyżej ${MAX_ATTACHED}.`
                : 'Tu trafią wycinki, którymi uzasadnisz werdykt.'}
            </p>
          )}
        </div>
      </div>

      {!sent && (
        <div className="case-section">
          <h3>
            Teczka sprawy <span>{p.clips.length ? `${p.clips.length} wyc.` : ''}</span>
          </h3>
          {folder.length > 0 && (
            <div className="case-folder">
              {folder.map((clip) => (
                <ClipCard
                  key={clip.id}
                  clip={clip}
                  onDragStart={(e) => {
                    e.dataTransfer.setData(CLIP_MIME, String(clip.id))
                    e.dataTransfer.effectAllowed = 'copy'
                  }}
                >
                  <div className="clip-actions">
                    <button className="primary" disabled={full} title={full ? `Werdykt ma już ${MAX_ATTACHED} dowody` : undefined} onClick={() => game.attach(clip.id)}>
                      Dołącz
                    </button>
                    <button onClick={() => game.removeClip(clip.id)}>Usuń</button>
                  </div>
                </ClipCard>
              ))}
            </div>
          )}
          {p.clips.length === 0 && (
            <p className="case-folder-hint">
              Wytnij fragment ekranu, który według Ciebie uzasadnia werdykt. Wyciąć możesz wszystko, co widać na ekranie, w każdym oknie.
            </p>
          )}
          <button className="case-snip" onClick={os.startSnip}>
            <SnipIcon size={18} />
            Nowy wycinek <kbd>Ctrl+Shift+S</kbd>
          </button>
          {import.meta.env.DEV && <DevEvidence caseId={caseId} />}
        </div>
      )}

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
 * Tylko w trybie deweloperskim: dowody sprawy z kotwicami i przycisk, który dodaje
 * wycinek trafiający w kotwicę bez szukania jej w narzędziach.
 */
function DevEvidence({ caseId }: { caseId: string }) {
  const game = useGame()
  const c = CASE_BY_ID[caseId]
  return (
    <details className="case-dev">
      <summary>Tryb deweloperski: dowody tej sprawy</summary>
      <ul>
        {c.evidence.map((e) => (
          <li key={e.id}>
            {{ trafny: '✔', slaby: '○', bledny: '✖' }[e.grade]} {e.label} <code>{anchorsOf(e).join(', ')}</code>{' '}
            <button
              onClick={() =>
                game.addClip({ anchor: anchorsOf(e)[0], source: { title: 'Tryb deweloperski' }, lines: [e.label], ratio: 3 })
              }
            >
              wytnij
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
