import { useState } from 'react'
import { GAME_CONFIG } from '../game/config'
import './StartScreen.css'

type Props = { onNewGame: () => void }

export function StartScreen({ onNewGame }: Props) {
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
          <button className="start-btn primary" onClick={onNewGame}>
            Rozpocznij zmianę
          </button>
          <button className="start-btn" disabled title="Brak zapisanej gry">
            Kontynuuj
          </button>
          <button className="start-btn" onClick={() => setPanel('howto')}>
            Jak grać
          </button>
          <button className="start-btn" onClick={() => setPanel('about')}>
            O grze
          </button>
        </nav>

        <p className="start-foot">
          Zmiana: {GAME_CONFIG.casesPerShift} zgłoszeń · presja czasu włączona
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
                  <li>W <b>Komunikatorze redakcji</b> dostajesz zgłoszenia do sprawdzenia: posty, artykuły, zdjęcia.</li>
                  <li>
                    Weryfikujesz je prawdziwymi narzędziami w <b>Microsoft Edge</b>: Google, Google Lens, TinEye,
                    Wayback Machine, WHOIS, Google Maps i bazy danych publicznych.
                  </li>
                  <li>Metadane zdjęć sprawdzasz tak jak w Windows: <b>prawy przycisk → Właściwości → Szczegóły</b>.</li>
                  <li>Przeciągasz znalezione dowody do komunikatora i wydajesz werdykt, zanim fałszywka się rozejdzie.</li>
                </ol>
                <p className="muted">Uwaga: nie każde zgłoszenie jest fałszywe.</p>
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
