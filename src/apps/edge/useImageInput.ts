import { useWeb } from '../../game/web'
import { useFiles } from '../../os/fs'
import { canonical } from './url'

/**
 * Obraz wskazany linkiem albo ścieżką: adres obrazu z przeglądarki („Kopiuj adres obrazu”),
 * ścieżka pliku z Eksploratora („Kopiuj jako ścieżkę”) albo wybór w oknie „Otwórz”.
 * Zwraca klucz obrazu (`image.file`), którego używają strony wyników.
 */
export function useImageInput() {
  const files = useFiles()
  const web = useWeb()
  return {
    fromLink(link: string): string | undefined {
      const typed = link.trim().replace(/"/g, '')
      const found = web.imageAt(canonical(typed))
      if (found) return found.file
      const name = (typed.split(/[\\/]/).pop() ?? '').toLowerCase()
      const disk = files.find((f) => f.type === 'image' && f.name.toLowerCase() === name)
      return disk?.type === 'image' ? disk.image.file : undefined
    },
    fromPath(path: string): string | undefined {
      const f = files.find((x) => x.path === path)
      return f?.type === 'image' ? f.image.file : undefined
    },
  }
}
