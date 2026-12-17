import type { ComponentType } from 'react'
import { APPS } from '../os/apps'
import type { Win } from '../os/windows/state'
import { Edge } from './edge/Edge'
import { Explorer } from './explorer/Explorer'
import { SaveAs } from './filedialog/SaveAs'
import { Properties } from './explorer/Properties'
import { Messenger } from './messenger/Messenger'
import { Notepad } from './notepad/Notepad'
import { Photos } from './photos/Photos'

/** Props każdej aplikacji: jej okno (id, parametry otwarcia), czy jest na wierzchu, zmiana tytułu i zamknięcie okna. */
export type AppProps = { win: Win; active: boolean; setTitle: (title: string) => void; close: () => void }

/** Zawartość okien. Kolejne aplikacje dopisujemy tutaj. */
const CONTENT: Partial<Record<Win['app'], ComponentType<AppProps>>> = {
  edge: Edge,
  explorer: Explorer,
  thispc: Explorer,
  recycle: Explorer,
  properties: Properties,
  saveas: SaveAs,
  photos: Photos,
  notepad: Notepad,
  messenger: Messenger,
}

export function AppContent(props: AppProps) {
  const { win } = props
  const Content = CONTENT[win.app]
  if (Content) return <Content {...props} />
  const { Icon } = APPS[win.app]
  return (
    <div className="app-placeholder">
      <Icon size={72} />
      <p>Ta aplikacja jest jeszcze w przygotowaniu.</p>
    </div>
  )
}
