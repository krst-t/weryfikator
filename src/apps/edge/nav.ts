import { createContext, useContext, type MouseEvent } from 'react'
import type { Attachment } from '../../game/types'

/** Nawigacja w karcie: strony i linki używają jej zamiast prawdziwych adresów. */
export type EdgeNav = {
  url: string
  navigate: (url: string) => void
  /** otwiera adres w nowej karcie obok bieżącej */
  openTab: (url: string) => void
  /** prawy przycisk na obrazie: menu przeglądarki z „Zapisz obraz jako…”; `imageUrl` to adres samego obrazu */
  imageMenu: (e: MouseEvent, image: Attachment, imageUrl: string) => void
}

export const EdgeNavContext = createContext<EdgeNav | null>(null)

export function useEdgeNav(): EdgeNav {
  const nav = useContext(EdgeNavContext)
  if (!nav) throw new Error('useEdgeNav musi być użyte wewnątrz karty Edge')
  return nav
}
