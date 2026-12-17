import { useEffect, type Dispatch } from 'react'
import { workArea, type WindowsAction, type WindowsState } from './state'
import { WindowFrame } from './WindowFrame'
import './windows.css'

/** Warstwa okien aplikacji: nad ikonami pulpitu, pod paskiem zadań i panelami systemu. */
export function WindowLayer({ state, dispatch }: { state: WindowsState; dispatch: Dispatch<WindowsAction> }) {
  // po zmianie rozmiaru przeglądarki (także na ekranie blokady) okna muszą zostać w zasięgu
  useEffect(() => {
    const fit = () => dispatch({ type: 'fit', area: workArea() })
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [dispatch])

  return (
    <div className="window-layer">
      {state.wins.map((w) => (
        <WindowFrame key={w.id} win={w} active={state.active === w.id} dispatch={dispatch} />
      ))}
    </div>
  )
}
