import { useState } from 'react'
import { APPS, START_PINNED, type AppId } from './apps'
import {
  ChevronRightGlyph,
  PowerGlyph,
  RestartGlyph,
  SearchGlyph,
  SleepGlyph,
  UserAvatar,
} from './icons'
import { USER_NAME } from './user'

type Props = {
  onOpenApp: (id: AppId) => void
  onLock: () => void
  onSignOut: () => void
  onRestart: () => void
  onShutdown: () => void
}

/** Menu Start Windows 11: wyszukiwanie, Przypięte, Polecane, konto i zasilanie. */
export function StartMenu({ onOpenApp, onLock, onSignOut, onRestart, onShutdown }: Props) {
  const [flyout, setFlyout] = useState<'none' | 'power' | 'user'>('none')

  return (
    <div className="start-menu-win acrylic" onMouseDown={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
      <div className="sm-body" onMouseDown={() => setFlyout('none')}>
        <div className="sm-search">
          <SearchGlyph size={16} />
          <input placeholder="Wyszukaj aplikacje, ustawienia i dokumenty" autoFocus />
        </div>

        <div className="sm-section-head">
          <span>Przypięte</span>
          <button className="sm-pill">
            Wszystkie aplikacje <ChevronRightGlyph size={10} />
          </button>
        </div>
        <div className="sm-grid">
          {START_PINNED.map((id) => {
            const { Icon, name } = APPS[id]
            return (
              <button key={id} className="sm-tile" onClick={() => onOpenApp(id)}>
                <Icon size={32} />
                <span>{name}</span>
              </button>
            )
          })}
        </div>

        <div className="sm-section-head">
          <span>Polecane</span>
        </div>
        <p className="sm-empty">
          Im częściej używasz urządzenia, tym więcej nowych aplikacji i ostatnio używanych plików będzie się tutaj
          wyświetlać.
        </p>
      </div>

      <div className="sm-footer">
        <button className="sm-user" onClick={() => setFlyout(flyout === 'user' ? 'none' : 'user')}>
          <UserAvatar size={32} />
          <span>{USER_NAME}</span>
        </button>
        <button className="sm-power" title="Zasilanie" onClick={() => setFlyout(flyout === 'power' ? 'none' : 'power')}>
          <PowerGlyph size={16} />
        </button>

        {flyout === 'user' && (
          <div className="sm-flyout acrylic sm-flyout-user">
            <button onClick={onLock}>Zablokuj</button>
            <button onClick={onSignOut}>Wyloguj</button>
          </div>
        )}
        {flyout === 'power' && (
          <div className="sm-flyout acrylic sm-flyout-power">
            <button onClick={onLock}>
              <SleepGlyph size={16} /> Uśpij
            </button>
            <button onClick={onShutdown}>
              <PowerGlyph size={16} /> Zamknij
            </button>
            <button onClick={onRestart}>
              <RestartGlyph size={16} /> Uruchom ponownie
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
