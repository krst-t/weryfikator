import type { ReactNode } from 'react'
import { useEdgeNav } from './nav'

/** Link na stronie: klik otwiera adres, Ctrl+klik albo środkowy przycisk otwiera go w nowej karcie. */
export function Link({ url, className = '', newTab = false, children }: { url: string; className?: string; newTab?: boolean; children: ReactNode }) {
  const nav = useEdgeNav()
  return (
    <span
      role="link"
      tabIndex={0}
      className={`web-link ${className}`}
      title={`https://${url}`}
      onClick={(e) => (newTab || e.ctrlKey ? nav.openTab(url) : nav.navigate(url))}
      onAuxClick={(e) => e.button === 1 && nav.openTab(url)}
      onMouseDown={(e) => e.button === 1 && e.preventDefault()}
      onKeyDown={(e) => e.key === 'Enter' && nav.navigate(url)}
    >
      {children}
    </span>
  )
}
