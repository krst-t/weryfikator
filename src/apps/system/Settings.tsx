import { useState } from 'react'
import { clearCareer, loadCareer, rankOf } from '../../game/save'
import { useSystem } from '../../os/system/state'
import './system.css'

/** Ustawienia: to samo, co w szybkich ustawieniach, oraz dorobek gracza. */
export function Settings() {
  const sys = useSystem()
  const [career, setCareer] = useState(loadCareer)
  const [asking, setAsking] = useState(false)
  const toggle = (label: string, on: boolean, change: () => void) => (
    <label className="st-row">
      <span>{label}</span>
      <input type="checkbox" role="switch" checked={on} onChange={change} />
    </label>
  )
  const slider = (label: string, value: number, key: 'brightness' | 'volume') => (
    <label className="st-row">
      <span>{label}</span>
      <input type="range" min={key === 'brightness' ? 20 : 0} max={100} value={value} onChange={(e) => sys.set({ [key]: Number(e.target.value) })} />
    </label>
  )
  return (
    <div className="st">
      <h1>Ustawienia</h1>
      <h2>Ekran i dźwięk</h2>
      {slider('Jasność', sys.brightness, 'brightness')}
      {slider('Głośność', sys.volume, 'volume')}
      {toggle('Nocne światło', sys.nightLight, () => sys.set({ nightLight: !sys.nightLight }))}
      <h2>Sieć</h2>
      {toggle(`Wi-Fi${sys.network ? ` (${sys.network})` : ''}`, sys.wifi, sys.toggleWifi)}
      {toggle('Tryb samolotowy', sys.airplane, sys.toggleAirplane)}
      {toggle('Bluetooth', sys.bluetooth, () => sys.set({ bluetooth: !sys.bluetooth }))}
      <h2>Powiadomienia</h2>
      {toggle('Nie przeszkadzać', sys.dnd, () => sys.set({ dnd: !sys.dnd }))}
      <h2>Twój dorobek</h2>
      <p className="st-row">
        <span>Stopień</span> <b>{rankOf(career.correct)}</b>
      </p>
      <p className="st-row">
        <span>Trafne werdykty</span>{' '}
        <b>
          {career.correct} z {career.cases}
        </b>
      </p>
      <p className="st-row">
        <span>Skończone zmiany · najlepszy wynik</span>{' '}
        <b>
          {career.shifts} · {career.best} pkt
        </b>
      </p>
      <p className="st-row">
        <span>{asking ? 'Na pewno? Tego nie da się cofnąć.' : 'Dorobek zapisuje się tylko w tej przeglądarce.'}</span>
        <button
          className="win-btn"
          disabled={!career.shifts}
          onClick={() => {
            if (!asking) return setAsking(true)
            clearCareer()
            setCareer(loadCareer())
            setAsking(false)
          }}
        >
          {asking ? 'Tak, wyczyść' : 'Wyczyść dorobek'}
        </button>
      </p>
    </div>
  )
}
