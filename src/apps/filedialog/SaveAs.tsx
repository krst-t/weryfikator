import { useEffect } from 'react'
import { useGame } from '../../game/state'
import type { AppProps } from '../AppContent'
import { FileDialog } from './FileDialog'

/** Okno „Zapisz jako” otwierane z menu obrazu w Edge: gracz wybiera folder i nazwę, a plik trafia na dysk. */
export function SaveAs({ win, setTitle, close }: AppProps) {
  const { saveFile } = useGame()
  const image = win.params?.image

  useEffect(() => setTitle('Zapisywanie jako'), [setTitle])

  if (!image) return null
  return (
    <FileDialog
      mode="save"
      defaultName={image.file}
      onCancel={close}
      onConfirm={(folder, name) => {
        saveFile({ folder, name, image })
        close()
      }}
    />
  )
}
