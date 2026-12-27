import { useState } from 'react'
import { APPS } from '../../os/apps'
import { useOs } from '../../os/os'
import './system.css'

/** Menedżer zadań: lista otwartych okien i „Zakończ zadanie”. */
export function TaskManager() {
  const { windows, closeWindow } = useOs()
  const [picked, setPicked] = useState<number | null>(null)
  return (
    <div className="tm">
      <header>
        <h1>Procesy</h1>
        <button
          className="win-btn"
          disabled={!windows.some((w) => w.id === picked)}
          onClick={() => {
            closeWindow(picked!)
            setPicked(null)
          }}
        >
          Zakończ zadanie
        </button>
      </header>
      <div className="tm-row tm-head">
        <span>Nazwa</span>
        <span>Pamięć</span>
      </div>
      {windows.map((w) => {
        const { Icon, name } = APPS[w.app]
        return (
          <button key={w.id} className={`tm-row${w.id === picked ? ' active' : ''}`} onClick={() => setPicked(w.id)}>
            <span>
              <Icon size={16} /> {w.title === name ? name : `${name} – ${w.title}`}
            </span>
            <span>{(80 + ((w.id * 73) % 240)).toLocaleString('pl-PL')} MB</span>
          </button>
        )
      })}
    </div>
  )
}
