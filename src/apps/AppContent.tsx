import type { ComponentType } from 'react'
import type { Win } from '../os/windows/state'
import { Edge } from './edge/Edge'
import { Explorer } from './explorer/Explorer'
import { SaveAs } from './filedialog/SaveAs'
import { Properties } from './explorer/Properties'
import { Calculator } from './calculator/Calculator'
import { Mail } from './mail/Mail'
import { Phone } from './phone/Phone'
import { Settings } from './system/Settings'
import { TaskManager } from './system/TaskManager'
import { Messenger } from './messenger/Messenger'
import { Notepad } from './notepad/Notepad'
import { Photos } from './photos/Photos'

/** Props każdej aplikacji: jej okno (id, parametry otwarcia), czy jest na wierzchu, zmiana tytułu i zamknięcie okna. */
export type AppProps = { win: Win; active: boolean; setTitle: (title: string) => void; close: () => void }

/** Zawartość okien. Kolejne aplikacje dopisujemy tutaj. */
const CONTENT: Record<Exclude<Win['app'], 'snip'>, ComponentType<AppProps>> = {
  edge: Edge,
  explorer: Explorer,
  thispc: Explorer,
  recycle: Explorer,
  properties: Properties,
  saveas: SaveAs,
  photos: Photos,
  notepad: Notepad,
  messenger: Messenger,
  mail: Mail,
  phone: Phone,
  calculator: Calculator,
  settings: Settings,
  taskmgr: TaskManager,
}

export function AppContent(props: AppProps) {
  // Narzędzie Wycinanie nie ma okna (src/os/snip)
  if (props.win.app === 'snip') return null
  const Content = CONTENT[props.win.app]
  return <Content {...props} />
}
