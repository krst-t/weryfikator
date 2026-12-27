import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { CASE_BY_ID } from '../../data/cases'
import { ClipCard } from '../../game/ClipCard'
import { loadCareer, nextRank, rankOf } from '../../game/save'
import { BOSS, GRADE_LABELS, gradeCounts, TOOL_NAMES, useGame, verdictLabel, type ChatMessage } from '../../game/state'
import { fmtTime } from '../../os/useClock'
import { USER_NAME } from '../../os/user'
import { CasePanel } from './CasePanel'
import { MaterialCard } from './MaterialCard'
import './messenger.css'

/** Rozmowy poza szefową: tło redakcji i podpowiedzi do narzędzi. */
const CHATS = [
  { id: 'boss', name: BOSS.name, initials: BOSS.initials, color: '#b3261e', status: 'Dostępna' },
  {
    id: 'team',
    name: 'Zespół weryfikacji',
    initials: 'ZW',
    color: '#5c2e91',
    status: '4 osoby',
    messages: [
      { from: 'Kuba Nowak', text: 'Hej, witamy nowego stażystę! 👋' },
      { from: 'Kuba Nowak', text: 'Zdjęcia sprawdzamy w Google Lens i TinEye. Metadane pliku znajdziesz w Eksploratorze: prawy przycisk → Właściwości → karta Szczegóły.' },
      { from: 'Ola Wiśniewska', text: 'WHOIS powie Ci, ile lat ma domena. Świeża domena i obietnica pieniędzy to czerwona lampka.' },
      { from: 'Ola Wiśniewska', text: 'A jak strona zniknęła albo ktoś ją po cichu zmienił, zajrzyj do Wayback Machine.' },
      { from: 'Kuba Nowak', text: 'Nagranie? Zatrzymaj klatkę, zapisz ją i wrzuć do Google Lens. Tak samo jak zdjęcie.' },
      { from: 'Ola Wiśniewska', text: 'Rejestry firm i leków, CERT, opinie, ceny i dekoder QR masz w folderach na pasku ulubionych. Mail obejrzyj w Poczcie razem z nagłówkami.' },
      { from: 'Kuba Nowak', text: 'I pamiętaj: że coś jest w rejestrze, to jeszcze nic nie znaczy. A „0 wykryć” to nie „bezpieczne”.' },
    ],
  },
  {
    id: 'it',
    name: 'Tomek (IT)',
    initials: 'TK',
    color: '#0f6cbd',
    status: 'Zaraz wracam',
    messages: [
      { from: 'Tomek (IT)', text: 'Cześć! Gdyby internet nie działał, sprawdź Wi-Fi w prawym dolnym rogu ekranu. Sieć redakcji to Redakcja_5G.' },
      { from: 'Tomek (IT)', text: 'I nie klikaj w linki z maili, których się nie spodziewasz 😉' },
    ],
  },
] as const

type ChatId = (typeof CHATS)[number]['id']

function Avatar({ initials, color, size = 32 }: { initials: string; color: string; size?: number }) {
  return (
    <span className="msgr-avatar" data-snip-ignore style={{ background: color, width: size, height: size, fontSize: size * 0.38 }}>
      {initials}
    </span>
  )
}

/** Komunikator redakcji: zgłoszenia od szefowej, panel sprawy z dowodami i werdyktem. */
export function Messenger({ active }: { active: boolean }) {
  const game = useGame()
  const [chat, setChat] = useState<ChatId>('boss')
  const { unread, read } = game

  // otwarta rozmowa z szefową = wiadomości przeczytane
  useEffect(() => {
    if (active && chat === 'boss' && unread) read()
  }, [active, chat, unread, read])

  const current = CHATS.find((c) => c.id === chat)!
  const lastBoss = game.messages.at(-1)

  return (
    <div className="msgr-wrap">
      <div className="msgr">
        <aside className="msgr-side">
          <div className="msgr-side-head">Czat</div>
          {CHATS.map((c) => (
            <button key={c.id} className={`msgr-chat${chat === c.id ? ' selected' : ''}`} onClick={() => setChat(c.id)}>
              <Avatar initials={c.initials} color={c.color} />
              <span className="msgr-chat-text">
                <span className="msgr-chat-name">{c.name}</span>
                <span className="msgr-chat-last">
                  {'messages' in c ? c.messages.at(-1)!.text : lastBoss ? lastPreview(lastBoss) : 'Brak wiadomości'}
                </span>
              </span>
              {c.id === 'boss' && unread > 0 && <span className="msgr-unread">{unread}</span>}
            </button>
          ))}
        </aside>
  
        <main className="msgr-main">
          <header className="msgr-head">
            <Avatar initials={current.initials} color={current.color} />
            <div>
              <div className="msgr-head-name">{current.name}</div>
              <div className="msgr-head-status">{current.status}</div>
            </div>
          </header>
          {'messages' in current ? (
            <Thread typing={false} deps={0}>
              {current.messages.map((m, i) => (
                <Bubble key={i} mine={false} author={m.from}>
                  <p>{m.text}</p>
                </Bubble>
              ))}
            </Thread>
          ) : (
            <Thread typing={game.typing} deps={game.messages.length}>
              {game.messages.map((m) => (
                <BossMessage key={m.id} m={m} />
              ))}
            </Thread>
          )}
          <div className="msgr-compose">
            {chat === 'boss' ? 'Odpowiedz szefowej werdyktem w panelu sprawy.' : 'Ta rozmowa jest tylko do odczytu.'}
          </div>
        </main>
  
        {chat === 'boss' && <CasePanel />}
      </div>
    </div>
  )
}

function lastPreview(m: ChatMessage): string {
  switch (m.kind) {
    case 'text':
      return m.text
    case 'case':
      return `Zgłoszenie: ${CASE_BY_ID[m.caseId].title}`
    case 'verdict':
      return 'Ty: werdykt wysłany'
    case 'feedback':
      return 'Ocena werdyktu'
    case 'summary':
      return 'Podsumowanie zmiany'
  }
}

/** Lista wiadomości przewijana do najnowszej. */
function Thread({ typing, deps, children }: { typing: boolean; deps: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (el) el.scrollTop = el.scrollHeight
  }, [deps, typing])
  return (
    <div className="msgr-thread" ref={ref}>
      {children}
      {typing && (
        <div className="msgr-typing">
          <span className="msgr-dots">
            <i />
            <i />
            <i />
          </span>
          {BOSS.name} pisze…
        </div>
      )}
    </div>
  )
}

function Bubble({ mine, author, time, children }: { mine: boolean; author: string; time?: number; children: ReactNode }) {
  return (
    <div className={`msgr-msg${mine ? ' mine' : ''}`}>
      <div className="msgr-meta">
        {!mine && <b>{author}</b>}
        {time !== undefined && <span>{fmtTime(new Date(time))}</span>}
      </div>
      <div className="msgr-bubble">{children}</div>
    </div>
  )
}

function BossMessage({ m }: { m: ChatMessage }) {
  const game = useGame()
  const mine = m.from === 'me'
  const author = mine ? USER_NAME : BOSS.name
  switch (m.kind) {
    case 'text':
      return (
        <Bubble mine={mine} author={author} time={m.time}>
          <p>{m.text}</p>
        </Bubble>
      )
    case 'case': {
      const c = CASE_BY_ID[m.caseId]
      const n = game.shift.indexOf(m.caseId) + 1
      return (
        <Bubble mine={false} author={author} time={m.time}>
          <div className="msgr-case-tag">
            Zgłoszenie {n} z {game.shift.length}: {c.title}
          </div>
          <p>{c.brief}</p>
          <p className="msgr-claim">{c.claim}</p>
          <MaterialCard c={c} />
        </Bubble>
      )
    }
    case 'verdict': {
      const r = game.progress[m.caseId].result!
      return (
        <Bubble mine author={author} time={m.time}>
          <p>
            Mój werdykt: <b>{verdictLabel(r.verdict)}</b>
          </p>
          {r.sent.length ? (
            <div className="clip-list">
              {r.sent.map(({ clip }) => (
                <ClipCard key={clip.id} clip={clip} />
              ))}
            </div>
          ) : (
            <p className="msgr-muted">Bez dowodów.</p>
          )}
        </Bubble>
      )
    }
    case 'feedback':
      return <Feedback caseId={m.caseId} time={m.time} />
    case 'summary':
      return <Summary time={m.time} />
  }
}

function Feedback({ caseId, time }: { caseId: string; time: number }) {
  const game = useGame()
  const c = CASE_BY_ID[caseId]
  const r = game.progress[caseId].result!
  const p = r.points
  return (
    <Bubble mine={false} author={BOSS.name} time={time}>
      <div className={`msgr-feedback ${r.correct ? 'ok' : 'wrong'}`}>
        <div className="msgr-feedback-head">
          {r.correct ? 'Dobra robota!' : 'Niestety, to nie to.'}{' '}
          <span>
            Poprawny werdykt: <b>{verdictLabel(c.correctVerdict)}</b>
          </span>
        </div>
        <p>{c.explanation}</p>
        {r.sent.length > 0 && (
          <div className="clip-list">
            {r.sent.map((s) => {
              const e = s.evidence ? c.evidence.find((x) => x.id === s.evidence) : undefined
              const kind = !e || s.repeat ? 'none' : e.grade === 'trafny' ? 'good' : e.grade === 'slaby' ? 'weak' : 'bad'
              return (
                <ClipCard key={s.clip.id} clip={s.clip} className={`judged ${kind}`}>
                  <p className="clip-judge">
                    {!e ? (
                      'Ten wycinek niczego nie dowodzi w tej sprawie.'
                    ) : s.repeat ? (
                      'Ten sam dowód co w innym wycinku, liczy się raz.'
                    ) : (
                      <>
                        <b>{GRADE_LABELS[e.grade]}:</b> {e.label}
                        <span className="clip-reason">{e.reason}</span>
                      </>
                    )}
                  </p>
                </ClipCard>
              )
            })}
          </div>
        )}
        {r.correct && r.sent.length === 0 && <p>Werdykt dobry, ale bez dowodów nie mogę go opublikować. Następnym razem dołącz to, co znalazłeś.</p>}
        {r.missed.length > 0 && (
          <div className="msgr-muted">
            Przydałoby się też:
            <ul className="msgr-missed">
              {c.evidence
                .filter((e) => r.missed.includes(e.id))
                .map((e) => (
                  <li key={e.id}>
                    {e.label}
                    {/* opis często sam zaczyna się od nazwy narzędzia, np. „TinEye: …” */}
                    {!e.label.startsWith(TOOL_NAMES[e.tool]) && <i> ({TOOL_NAMES[e.tool]})</i>}
                  </li>
                ))}
            </ul>
          </div>
        )}
        <p className="msgr-tip">
          <b>Na przyszłość:</b> {c.tip}
        </p>
        <table className="msgr-points">
          <tbody>
            <tr>
              <td>Werdykt</td>
              <td>{p.verdict}</td>
            </tr>
            <tr>
              <td>Dowody</td>
              <td>{p.evidence}</td>
            </tr>
            <tr>
              <td>Czas{r.overtime ? ' (po terminie)' : ''}</td>
              <td>{p.time}</td>
            </tr>
            <tr>
              <th>Razem</th>
              <th>{p.total} pkt</th>
            </tr>
          </tbody>
        </table>
        {r.reputation !== 0 && <p className="msgr-rep">Zaufanie czytelników: {r.reputation} pkt proc.</p>}
        {game.progress[caseId].formsSent.map((url) => (
          <p key={url} className="msgr-form-sent">
            <b>Uwaga:</b> wysłałeś formularz na stronie {url}. Jeśli wpisałeś w nim prawdziwe dane, przesłałeś je oszustom. Na stronie, której nie
            sprawdziłeś, nie podawaj danych osobowych, numeru karty ani kodu CVV.
          </p>
        ))}
      </div>
    </Bubble>
  )
}

function Summary({ time }: { time: number }) {
  const game = useGame()
  const results = game.shift.map((id) => game.progress[id]?.result).filter((r) => r !== undefined)
  const correct = results.filter((r) => r.correct).length
  const grades = gradeCounts(results.flatMap((r) => r.sent))
  // dorobek jest już zapisany z tą zmianą (GameProvider)
  const career = loadCareer()
  const next = nextRank(career.correct)
  return (
    <Bubble mine={false} author={BOSS.name} time={time}>
      <div className="msgr-summary">
        <div className="msgr-feedback-head">Koniec zmiany! Dziękuję za dziś.</div>
        <div className="msgr-stats">
          <div>
            <b>
              {correct}/{game.shift.length}
            </b>
            trafne werdykty
          </div>
          <div>
            <b>{game.score}</b>punkty
          </div>
          <div>
            <b>{game.reputation}%</b>zaufanie czytelników
          </div>
        </div>
        <p className="msgr-muted">
          Dowody: trafne {grades.trafny}, słabe {grades.slaby}, fałszywe tropy {grades.bledny}.
        </p>
        <ul className="msgr-shift">
          {game.shift.map((id) => {
            const r = game.progress[id]?.result
            return (
              <li key={id} className={r?.correct ? 'ok' : 'wrong'}>
                {r?.correct ? '✓' : '✗'} {CASE_BY_ID[id].title}: <b>{verdictLabel(CASE_BY_ID[id].correctVerdict)}</b>
              </li>
            )
          })}
        </ul>
        <p>
          Twój stopień: <b>{rankOf(career.correct)}</b>
          {next && ` (do następnego brakuje ${next[0] - career.correct} trafnych werdyktów)`}
        </p>
        <p>
          {correct === game.shift.length
            ? 'Bezbłędnie, brawo.'
            : 'Nie wszystko poszło idealnie, ale tak się uczy tej pracy. Przeczytaj jeszcze raz moje uwagi powyżej.'}
        </p>
      </div>
    </Bubble>
  )
}
