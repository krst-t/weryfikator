import { useEffect, type ReactNode } from 'react'
import { useGame } from './state'

type Props = {
  /** id kotwicy; bez id fragment jest zwykłą treścią */
  anchor?: string
  className?: string
  children: ReactNode
}

/**
 * Niewidoczna kotwica dowodu. Fragment wygląda dokładnie jak reszta treści, bo gracz sam ma uznać,
 * że coś jest dowodem. Narzędzie Wycinanie (src/os/snip) sprawdza, czy wycinek objął kotwicę,
 * a sprawa (Evidence.anchors) mówi, co ta kotwica w niej znaczy.
 */
export function Anchor({ anchor, className, children }: Props) {
  const { discover } = useGame()

  // to, co gracz miał przed oczami, liczy się jako znalezione (do podpowiedzi „przydałoby się też”)
  useEffect(() => {
    if (anchor) discover(anchor)
  }, [anchor, discover])

  return (
    <div className={className} data-anchor={anchor}>
      {children}
    </div>
  )
}
