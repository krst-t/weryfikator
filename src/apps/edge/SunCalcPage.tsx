import { useState } from 'react'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import { direction, sunPosition } from './sun'

const fmt = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

/** SunCalc: gdzie jest Słońce i jaki cień rzuca 10-metrowy słup w Kamieńcu danego dnia o danej godzinie. */
export function SunCalcPage() {
  const web = useWeb()
  const [date, setDate] = useState('2026-12-17')
  const [hour, setHour] = useState(12)
  const { altitude, azimuth } = sunPosition(date, hour)
  const up = altitude > 0.5
  const shadow = up ? 10 / Math.tan((altitude * Math.PI) / 180) : 0
  const a = ((azimuth - 90) * Math.PI) / 180
  const len = Math.min(88, 18 + shadow * 1.6)
  return (
    <div className="svc sc">
      <header className="sc-head">
        ☀ <b>SunCalc</b> <span>Kamieniec Nadrzeczny</span>
      </header>
      <div className="sc-body">
        <svg viewBox="-110 -110 220 220" className="sc-dial" role="img" aria-label="Kierunek słońca i cienia">
          <circle r="96" fill="#eef4e6" stroke="#9aa58a" />
          {(['N', 'E', 'S', 'W'] as const).map((d, i) => (
            <text key={d} x={[0, 104, 0, -104][i]} y={[-99, 4, 107, 4][i]} textAnchor="middle" fontSize="11">
              {d}
            </text>
          ))}
          {up && (
            <>
              <path d={`M0 0 L${-Math.cos(a) * len} ${-Math.sin(a) * len}`} stroke="#444" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
              <path d={`M0 0 L${Math.cos(a) * 80} ${Math.sin(a) * 80}`} stroke="#f0a500" strokeWidth="2" strokeDasharray="5 4" />
              <circle cx={Math.cos(a) * 80} cy={Math.sin(a) * 80} r="10" fill="#ffc107" stroke="#e08e00" />
            </>
          )}
          <circle r="5" fill="#c62828" />
        </svg>
        <div className="sc-side">
          <label>
            Data
            <input type="date" value={date} min="2015-01-01" max="2027-12-31" onChange={(e) => e.target.value && setDate(e.target.value)} />
          </label>
          <label>
            Godzina: <b>{fmt(hour)}</b>
            <input type="range" min={0} max={23.75} step={0.25} value={hour} onChange={(e) => setHour(Number(e.target.value))} />
          </label>
          <Anchor anchor={web.sunAnchor(date, hour)} className="sc-out">
            <p>
              {date.split('-').reverse().join('.')}, godz. {fmt(hour)}
            </p>
            {up ? (
              <>
                <p>
                  Słońce: {direction(azimuth)}, {Math.round(altitude)}° nad horyzontem
                </p>
                <p>
                  Cień słupa o wysokości 10 m: <b>{Math.round(shadow)} m</b>, w stronę: {direction(azimuth + 180)}
                </p>
              </>
            ) : (
              <p>
                <b>Słońce jest pod horyzontem</b> albo tuż nad nim. Nie ma wyraźnych cieni.
              </p>
            )}
          </Anchor>
        </div>
      </div>
    </div>
  )
}
