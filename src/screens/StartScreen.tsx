import { useState } from 'react'
import { GAME_CONFIG } from '../game/config'
import { loadCareer, loadShift, rankOf } from '../game/save'
import './StartScreen.css'

type Props = { onNewGame: () => void; onContinue: () => void }

export function StartScreen({ onNewGame, onContinue }: Props) {
  const [saved] = useState(loadShift)
  const [career] = useState(loadCareer)
  const [panel, setPanel] = useState<'none' | 'howto' | 'about'>('none')

  return (
    <div className="start-screen">
      <div className="start-noise" aria-hidden />
      <div className="start-card">
        <div className="start-badge">SPRAWDZAM.NET · DZIAŁ WERYFIKACJI</div>
        <h1 className="start-title">
          WERYFIKATOR<span className="start-cursor">_</span>
        </h1>
        <p className="start-sub">Symulator pracy fact-checkera</p>

        <nav className="start-menu">
          {saved && (
            <button className="start-btn primary" onClick={onContinue}>
              Kontynuuj zmianę (sprawa {Math.max(1, saved.state.current + 1)} z {saved.state.shift.length})
            </button>
          )}
          <button className={`start-btn${saved ? '' : ' primary'}`} onClick={onNewGame} title={saved ? 'Zapisana zmiana przepadnie' : undefined}>
            {saved ? 'Nowa zmiana' : 'Rozpocznij zmianę'}
          </button>
          <button className="start-btn" onClick={() => setPanel('howto')}>
            Jak grać
          </button>
          <button className="start-btn" onClick={() => setPanel('about')}>
            O grze
          </button>
        </nav>

        <p className="start-foot">
          {career.shifts > 0
            ? `${rankOf(career.correct)} · trafne werdykty: ${career.correct} z ${career.cases} · najlepsza zmiana: ${career.best} pkt`
            : `Zmiana: ${GAME_CONFIG.casesPerShift} zgłoszeń, około 30 minut · gra zapisuje się sama`}
        </p>
      </div>

      {panel !== 'none' && (
        <div className="start-modal-backdrop" onClick={() => setPanel('none')}>
          <div className="start-modal" onClick={(e) => e.stopPropagation()}>
            {panel === 'howto' ? (
              <>
                <h2>Jak grać</h2>
                <ol>
                  <li>Zaczynasz zmianę w redakcji. Komputer służbowy działa jak zwykły Windows 11.</li>
                  <li>W <b>Komunikatorze redakcji</b> dostajesz zgłoszenia do sprawdzenia: posty, zdjęcia, maile, SMS-y. Każde ma jedno zdanie, które oceniasz.</li>
                  <li>
                    Sprawdzasz je narzędziami z paska ulubionych w <b>Microsoft Edge</b>: Google, Google Lens, TinEye, WHOIS,
                    Wayback Machine, Mapy, rejestry firm i leków, opinie, ceny. Maile są w <b>Poczcie</b>, SMS-y w <b>Łączu z telefonem</b>.
                  </li>
                  <li>Metadane zdjęć sprawdzasz tak jak w Windows: <b>prawy przycisk → Właściwości → Szczegóły</b>.</li>
                  <li>
                    Dowody <b>wycinasz z ekranu</b> (nożyczki na pasku zadań albo Ctrl+Shift+S). Do werdyktu dołączasz najwyżej trzy
                    najważniejsze. Liczy się nie tylko werdykt, ale i to, czym go uzasadnisz.
                  </li>
                </ol>
                <p className="muted">Uwaga: nie każde zgłoszenie jest fałszywe, a część narzędzi podsuwa mylące tropy.</p>
              </>
            ) : (
              <>
                <h2>O grze</h2>
                <p>
                  Weryfikator to gra edukacyjna o dezinformacji w sieci. Narzędzia w grze nazywają się i wyglądają
                  tak jak prawdziwe, żeby po grze łatwo było z nich korzystać naprawdę.
                </p>
                <p>
                  Wszystkie narzędzia, strony i system działają tu offline jako <b>symulacja</b>. Ich nazwy i znaki
                  należą do właścicieli, a gra nie jest z nimi powiązana. Redakcja Sprawdzam.net oraz wszystkie
                  osoby i wydarzenia w zgłoszeniach są fikcyjne.
                </p>
              </>
            )}
            <button className="start-btn primary small" onClick={() => setPanel('none')}>
              Zamknij
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
