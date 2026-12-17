import { useEffect } from 'react'
import { WindowsLogo } from '../os/icons'
import { Spinner } from '../os/Spinner'
import './system-screens.css'

/** Uruchamianie systemu: logo + kręcące się kropki. Kliknięcie pomija animację. */
export function BootScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="boot-screen" onClick={onDone}>
      <div className="boot-logo">
        <WindowsLogo size={120} color="#0f7ad8" />
      </div>
      <div className="boot-spinner">
        <Spinner size={44} />
      </div>
    </div>
  )
}
