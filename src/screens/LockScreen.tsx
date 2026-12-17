import { useEffect, useState } from 'react'
import { Wallpaper } from '../os/Wallpaper'
import { AccessibilityGlyph, BatteryGlyph, NoInternetGlyph, PowerGlyph, UserAvatar, WifiGlyph } from '../os/icons'
import { useSystem } from '../os/system/state'
import { Spinner } from '../os/Spinner'
import { fmtLongDate, fmtTime, useClock } from '../os/useClock'
import './system-screens.css'

import { USER_NAME } from '../os/user'

type Stage = 'lock' | 'login' | 'welcome'

/** Ekran blokady → ekran logowania → „Witamy”. */
export function LockScreen({ onLoggedIn, onShutdown }: { onLoggedIn: () => void; onShutdown: () => void }) {
  const now = useClock()
  const sys = useSystem()
  const [stage, setStage] = useState<Stage>('lock')

  // dowolny klawisz podnosi ekran blokady, Enter loguje
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (stage === 'lock') setStage('login')
      else if (stage === 'login' && e.key === 'Enter') setStage('welcome')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stage])

  useEffect(() => {
    if (stage !== 'welcome') return
    const t = setTimeout(onLoggedIn, 1800)
    return () => clearTimeout(t)
  }, [stage, onLoggedIn])

  return (
    <div className={`lock-screen stage-${stage}`}>
      <div className="lock-bg">
        <Wallpaper dim={stage === 'lock' ? 0.1 : 0} />
      </div>

      {stage === 'lock' && (
        <div className="lock-front" onClick={() => setStage('login')}>
          <div className="lock-clock">
            <div className="lock-time">{fmtTime(now)}</div>
            <div className="lock-date">{fmtLongDate(now)}</div>
          </div>
          <div className="lock-status">
            {sys.online ? <WifiGlyph size={18} /> : <NoInternetGlyph size={18} />}
            <BatteryGlyph size={20} percent={sys.battery} />
          </div>
        </div>
      )}

      {stage !== 'lock' && (
        <div className="login-front">
          <div className="login-center">
            <UserAvatar size={190} />
            <div className="login-name">{USER_NAME}</div>
            {stage === 'login' ? (
              <button className="login-btn" autoFocus onClick={() => setStage('welcome')}>
                Zaloguj się
              </button>
            ) : (
              <div className="login-welcome">
                <Spinner size={32} />
                <span>Witamy</span>
              </div>
            )}
          </div>

          <div className="login-corner">
            <button className="login-icon" title="Sieć"><WifiGlyph size={18} /></button>
            <button className="login-icon" title="Ułatwienia dostępu"><AccessibilityGlyph size={18} /></button>
            <button className="login-icon" title="Zasilanie: wróć do menu gry" onClick={onShutdown}>
              <PowerGlyph size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
