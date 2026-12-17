import { useEffect, useState } from 'react'
import { useFile } from '../../os/fs'
import type { AppProps } from '../AppContent'
import './notepad.css'

/** Notatnik: edytor tekstu (zmiany nie są zapisywane na „dysk”). */
export function Notepad({ win, setTitle }: AppProps) {
  const file = useFile(win.params?.path)
  const [text, setText] = useState(file?.type === 'text' ? file.text : '')
  const [pos, setPos] = useState({ line: 1, col: 1 })
  const dirty = file?.type === 'text' ? text !== file.text : text !== ''

  useEffect(() => setTitle(`${dirty ? '*' : ''}${file?.name ?? 'Bez tytułu'} – Notatnik`), [file, dirty, setTitle])

  return (
    <div className="np">
      <div className="np-menu">
        <span>Plik</span>
        <span>Edytuj</span>
        <span>Wyświetl</span>
      </div>
      <textarea
        value={text}
        autoFocus
        spellCheck={false}
        onChange={(e) => setText(e.target.value)}
        onSelect={(e) => {
          const before = e.currentTarget.value.slice(0, e.currentTarget.selectionStart).split('\n')
          setPos({ line: before.length, col: before.at(-1)!.length + 1 })
        }}
      />
      <div className="np-status">
        <span>
          Wiersz {pos.line}, kolumna {pos.col}
        </span>
        <span>100%</span>
        <span>Windows (CRLF)</span>
        <span>UTF-8</span>
      </div>
    </div>
  )
}
