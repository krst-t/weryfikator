import { useRef, useState, type ComponentType, type CSSProperties } from 'react'
import {
  AccessibilityGlyph,
  AirplaneGlyph,
  BackGlyph,
  BatteryGlyph,
  BluetoothGlyph,
  ChevronRightGlyph,
  GearGlyph,
  LeafGlyph,
  NightLightGlyph,
  PencilGlyph,
  SunGlyph,
  VolumeGlyph,
  WifiGlyph,
} from '../icons'
import { NETWORKS, useSystem, volumeLevel, type WifiNetwork } from '../system/state'

type Props = { onOpenSettings: () => void; initialPage?: 'main' | 'wifi' }

/** Szybkie ustawienia Windows 11 (klik w ikony sieci/głośności/baterii). */
export function QuickSettings({ onOpenSettings, initialPage = 'main' }: Props) {
  const [page, setPage] = useState<'main' | 'wifi'>(initialPage)
  return (
    <div className="flyout-panel qs-panel acrylic" onMouseDown={(e) => e.stopPropagation()}>
      {page === 'main' ? (
        <MainPage onWifiMore={() => setPage('wifi')} onOpenSettings={onOpenSettings} />
      ) : (
        <WifiPage onBack={() => setPage('main')} onOpenSettings={onOpenSettings} />
      )}
    </div>
  )
}

// ---------------------------------------------------------------- strona główna

function MainPage({ onWifiMore, onOpenSettings }: { onWifiMore: () => void; onOpenSettings: () => void }) {
  const sys = useSystem()
  const lastVolume = useRef(sys.volume || 50)

  const toggleMute = () => {
    if (sys.volume > 0) {
      lastVolume.current = sys.volume
      sys.set({ volume: 0 })
    } else sys.set({ volume: lastVolume.current })
  }

  return (
    <>
      <div className="qs-body">
        <div className="qs-grid">
          <Tile
            label={sys.network ?? 'Wi-Fi'}
            Icon={WifiGlyph}
            on={sys.wifi}
            onClick={sys.toggleWifi}
            onMore={onWifiMore}
            tip="Zarządzaj połączeniami Wi-Fi"
          />
          <Tile label="Bluetooth" Icon={BluetoothGlyph} on={sys.bluetooth} onClick={() => sys.set({ bluetooth: !sys.bluetooth })} />
          <Tile label="Tryb samolotowy" Icon={AirplaneGlyph} on={sys.airplane} onClick={sys.toggleAirplane} />
          <Tile
            label="Oszczędzanie baterii"
            Icon={LeafGlyph}
            on={sys.batterySaver}
            onClick={() => sys.set({ batterySaver: !sys.batterySaver })}
          />
          <Tile label="Nocne światło" Icon={NightLightGlyph} on={sys.nightLight} onClick={() => sys.set({ nightLight: !sys.nightLight })} />
          <Tile label="Ułatwienia dostępu" Icon={AccessibilityGlyph} on={false} onClick={onOpenSettings} onMore={onOpenSettings} />
        </div>

        <div className="qs-slider-row">
          <span className="qs-slider-icon">
            <SunGlyph size={18} />
          </span>
          <Slider value={sys.brightness} min={5} onChange={(v) => sys.set({ brightness: v })} label="Jasność" />
        </div>
        <div className="qs-slider-row">
          <button className="qs-slider-icon btn" onClick={toggleMute} title={sys.volume ? 'Wycisz' : 'Wyłącz wyciszenie'}>
            <VolumeGlyph size={18} level={volumeLevel(sys.volume)} />
          </button>
          <Slider value={sys.volume} onChange={(v) => sys.set({ volume: v })} label="Głośność" />
          <button className="qs-icon-btn" title="Wybierz wyjście dźwięku">
            <ChevronRightGlyph size={14} />
          </button>
        </div>
      </div>

      <div className="qs-footer">
        <span className="qs-battery">
          <BatteryGlyph size={20} percent={sys.battery} saver={sys.batterySaver} />
          {sys.battery}%
        </span>
        <span className="qs-footer-btns">
          <button className="qs-icon-btn" title="Edytuj szybkie ustawienia">
            <PencilGlyph size={16} />
          </button>
          <button className="qs-icon-btn" title="Wszystkie ustawienia" onClick={onOpenSettings}>
            <GearGlyph size={16} />
          </button>
        </span>
      </div>
    </>
  )
}

type TileProps = {
  label: string
  Icon: ComponentType<{ size?: number }>
  on: boolean
  onClick: () => void
  onMore?: () => void
  tip?: string
}

/** Kafelek szybkiego ustawienia; z onMore jest dzielony na przełącznik i strzałkę „więcej”. */
function Tile({ label, Icon, on, onClick, onMore, tip }: TileProps) {
  return (
    <div className="qs-tile-wrap">
      <div className={`qs-tile${on ? ' on' : ''}${onMore ? ' split' : ''}`}>
        <button className="qs-tile-main" onClick={onClick} aria-pressed={on}>
          <Icon size={18} />
        </button>
        {onMore && (
          <button className="qs-tile-more" onClick={onMore} title={tip}>
            <ChevronRightGlyph size={12} />
          </button>
        )}
      </div>
      <span className="qs-tile-label">{label}</span>
    </div>
  )
}

function Slider({ value, onChange, min = 0, label }: { value: number; onChange: (v: number) => void; min?: number; label: string }) {
  const pct = ((value - min) / (100 - min)) * 100
  return (
    <input
      className="win-slider"
      type="range"
      min={min}
      max={100}
      value={value}
      aria-label={label}
      title={`${value}`}
      style={{ '--val': `${pct}%` } as CSSProperties}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  )
}

// ---------------------------------------------------------------- lista sieci Wi-Fi

/** Hasło do sieci gości: można je kiedyś „znaleźć” w grze. Sieć redakcji jest zapamiętana. */
const PASSWORDS: Record<string, string> = { Sprawdzam_Goscie: 'sprawdzam2026' }

function WifiPage({ onBack, onOpenSettings }: { onBack: () => void; onOpenSettings: () => void }) {
  const sys = useSystem()
  const [selected, setSelected] = useState<string | null>(sys.network)

  return (
    <>
      <div className="qs-sub-head">
        <button className="qs-icon-btn" onClick={onBack} title="Wstecz">
          <BackGlyph size={16} />
        </button>
        <span className="qs-sub-title">Wi-Fi</span>
        <Toggle on={sys.wifi} onChange={sys.toggleWifi} label="Wi-Fi" />
      </div>

      <div className="qs-net-list">
        {sys.airplane && <p className="qs-net-empty">Tryb samolotowy jest włączony.</p>}
        {!sys.airplane && !sys.wifi && <p className="qs-net-empty">Wi-Fi jest wyłączone.</p>}
        {sys.wifi &&
          [...NETWORKS]
            .sort((a, b) => Number(b.ssid === sys.network) - Number(a.ssid === sys.network))
            .map((n) => (
              <NetworkRow
                key={n.ssid}
                net={n}
                expanded={selected === n.ssid}
                onSelect={() => setSelected(selected === n.ssid ? null : n.ssid)}
              />
            ))}
      </div>

      <div className="qs-footer">
        <button className="qs-link" onClick={onOpenSettings}>
          Więcej ustawień Wi-Fi
        </button>
      </div>
    </>
  )
}

function NetworkRow({ net, expanded, onSelect }: { net: WifiNetwork; expanded: boolean; onSelect: () => void }) {
  const sys = useSystem()
  const connected = sys.network === net.ssid
  const [step, setStep] = useState<'idle' | 'password' | 'checking' | 'error'>('idle')
  const [pwd, setPwd] = useState('')
  const [auto, setAuto] = useState(true)

  const status = connected
    ? `Połączono, ${net.secured ? 'zabezpieczona' : 'otwarta'}`
    : net.secured
      ? 'Zabezpieczona'
      : 'Otwarta'

  const tryConnect = () => {
    if (!net.secured || net.known) return sys.connect(net.ssid)
    setStep('password')
  }

  const submitPassword = () => {
    setStep('checking')
    setTimeout(() => {
      if (PASSWORDS[net.ssid] && PASSWORDS[net.ssid] === pwd) {
        setStep('idle')
        sys.connect(net.ssid)
      } else setStep('error')
    }, 1400)
  }

  return (
    <div className={`qs-net${expanded ? ' expanded' : ''}${connected ? ' connected' : ''}`} onClick={() => !expanded && onSelect()}>
      <div className="qs-net-head" onClick={() => expanded && onSelect()}>
        <WifiGlyph size={20} level={net.signal} lock={net.secured} />
        <div>
          <div className="qs-net-name">{net.ssid}</div>
          <div className="qs-net-status">{status}</div>
        </div>
      </div>

      {expanded && (
        <div className="qs-net-body" onClick={(e) => e.stopPropagation()}>
          {!net.secured && !connected && (
            <p className="qs-net-warn">Inne osoby mogą zobaczyć informacje, które przesyłasz przez tę sieć.</p>
          )}

          {connected ? (
            <div className="qs-net-actions">
              <button className="win-btn" onClick={sys.disconnect}>
                Rozłącz
              </button>
            </div>
          ) : step === 'idle' ? (
            <>
              <label className="win-check">
                <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
                Połącz automatycznie
              </label>
              <div className="qs-net-actions">
                <button className="win-btn accent" onClick={tryConnect}>
                  Połącz
                </button>
              </div>
            </>
          ) : step === 'checking' ? (
            <p className="qs-net-info">Sprawdzanie wymagań sieci</p>
          ) : (
            <>
              <p className="qs-net-info">
                {step === 'error' ? 'Nieprawidłowy klucz zabezpieczeń sieciowych. Spróbuj ponownie.' : 'Wprowadź klucz zabezpieczeń sieciowych'}
              </p>
              <input
                className="win-input"
                type="password"
                autoFocus
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && pwd && submitPassword()}
              />
              <div className="qs-net-actions two">
                <button className="win-btn accent" disabled={!pwd} onClick={submitPassword}>
                  Dalej
                </button>
                <button
                  className="win-btn"
                  onClick={() => {
                    setStep('idle')
                    setPwd('')
                  }}
                >
                  Anuluj
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button className={`win-toggle${on ? ' on' : ''}`} role="switch" aria-checked={on} aria-label={label} onClick={onChange}>
      <span />
    </button>
  )
}
