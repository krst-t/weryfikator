import { createContext, useContext } from 'react'
import type { AppId } from './apps'
import type { WinParams } from './windows/state'

/** Zdarzenie dla otwartego okna Edge: otwórz adres w nowej karcie (detail: { id: numer okna, url }). */
export const EDGE_OPEN_URL = 'weryfikator:edge-open-url'
export type EdgeOpenUrlDetail = { id: number; url: string }

/** Usługi systemu dostępne dla aplikacji. */
export type OsApi = {
  /** otwiera adres w Microsoft Edge: w nowej karcie ostatnio używanego okna albo w nowym oknie */
  openUrl: (url: string) => void
  /** otwiera nowe okno aplikacji, np. Właściwości pliku */
  openApp: (app: AppId, params?: WinParams) => void
  /** włącza Narzędzie Wycinanie (to samo co Ctrl+Shift+S) */
  startSnip: () => void
}

export const OsContext = createContext<OsApi>({ openUrl: () => {}, openApp: () => {}, startSnip: () => {} })

export const useOs = () => useContext(OsContext)
