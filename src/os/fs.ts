import { useMemo } from 'react'
import { useGame } from '../game/state'
import type { Attachment, FolderId } from '../game/types'
import { USER_NAME } from './user'

/**
 * Symulowany dysk: foldery użytkownika i pliki. Na początku jest prawie pusty; zdjęcia ze zgłoszeń
 * gracz zapisuje sam z przeglądarki („Zapisz obraz jako…” w Edge), do wybranego folderu.
 * Ścieżka pliku w grze to '<folder>/<nazwa>', np. 'downloads/zalane_centrum.jpg'.
 */

export type { FolderId }

export const FOLDERS: Record<FolderId, { name: string; dir: string }> = {
  desktop: { name: 'Pulpit', dir: 'Desktop' },
  downloads: { name: 'Pobrane', dir: 'Downloads' },
  documents: { name: 'Dokumenty', dir: 'Documents' },
  pictures: { name: 'Obrazy', dir: 'Pictures' },
  music: { name: 'Muzyka', dir: 'Music' },
  videos: { name: 'Wideo', dir: 'Videos' },
}
export const FOLDER_IDS = Object.keys(FOLDERS) as FolderId[]

type FileBase = { path: string; name: string; folder: FolderId; bytes: number; created: Date; modified: Date }
export type FsFile =
  | (FileBase & { type: 'image'; image: Attachment })
  | (FileBase & { type: 'text'; text: string })

export const TYPE_NAMES: Record<FsFile['type'], { name: string; ext: string; app: string }> = {
  image: { name: 'Plik JPG', ext: '.jpg', app: 'Zdjęcia' },
  text: { name: 'Dokument tekstowy', ext: '.txt', app: 'Notatnik' },
}

/** Pełna ścieżka w stylu Windows, np. C:\Users\Stażysta\Downloads */
export const windowsDir = (folder: FolderId) => `C:\\Users\\${USER_NAME}\\${FOLDERS[folder].dir}`
export const windowsPath = (f: FsFile) => `${windowsDir(f.folder)}\\${f.name}`

const NOTES = `Szkolenie dla stażystów – notatki

Narzędzia są na pasku ulubionych w Edge. Rejestry leżą tam w czterech folderach.
Poczta i Łącze z telefonem są w menu Start: tam trafiają maile i SMS-y od czytelników.

1. ZDJĘCIE. Kliknij je prawym przyciskiem → „Zapisz obraz jako…”, potem sprawdź w Google
   Lens albo TinEye, gdzie i kiedy było w sieci wcześniej. TinEye zaczyna od najstarszego.
   Metadane: prawy przycisk na pliku → Właściwości → Szczegóły. Data wykonania to NIE to
   samo co data pobrania. Obejrzyj też samo zdjęcie: napisy, dłonie, cienie, porę roku.
2. NAGRANIE. Zatrzymaj je, zapisz klatkę i sprawdź ją jak zdjęcie. Szukaj całej wersji.
3. MIEJSCE. Porównaj zdjęcie ze Street View w Mapach Google. Spójrz na datę widoku.
4. STRONA. Kto ją prowadzi („O nas”)? Ile ma lat (WHOIS)? Jak wyglądała dawniej (Wayback
   Machine)? Przeczytaj adres w pasku literka po literce. Kłódka nie znaczy, że jest uczciwa.
5. AUTOR. Kliknij jego nazwę i obejrzyj profil. Od kiedy ma konto? Co publikuje?
6. FIRMA I SKLEP. CEIDG i KRS mówią, czy firma istnieje. Biała lista VAT: czyje to konto.
   KNF: ostrzeżenia. Trustpilot i Ceneo: opinie i historia cen. Biblioteka reklam: kto płaci.
7. MAIL I SMS. Nazwę nadawcy łatwo podrobić. W Poczcie rozwiń nagłówki wiadomości, a numer
   i link sprawdź w folderze „Linki i numery”.
8. LEKI I LEKARZE. Rejestr leków, decyzje GIF, rejestr lekarzy. Wpis w GIS to tylko
   zgłoszenie producenta. Badanie: ile osób, z czym je porównano, kto zapłacił.
9. LICZBY. Znajdź dane, z których powstały (dane.gov.pl), i policz sam: kalkulator jest
   w menu Start. Procent bez „z ilu” nic nie mówi.
10. WYKRYWACZ AI zgaduje. Jego procent to wskazówka, nigdy dowód.
11. ŹRÓDŁO. Komunikat, uchwała, cennik, dane. Dziesięć portali z tym samym zdaniem to wciąż
    jedno źródło, a komentarz to nie dowód.
12. Nie każda zaskakująca informacja jest fałszywa, a czasem jeszcze nic nie wiadomo.
`

const STATIC: FsFile[] = [
  {
    type: 'text',
    path: 'documents/Notatki ze szkolenia.txt',
    name: 'Notatki ze szkolenia.txt',
    folder: 'documents',
    bytes: new Blob([NOTES]).size,
    created: new Date(2026, 11, 10, 9, 14),
    modified: new Date(2026, 11, 10, 11, 52),
    text: NOTES,
  },
]

/** Wszystkie pliki na dysku w tej chwili gry. */
export function useFiles(): FsFile[] {
  const { saved } = useGame()
  return useMemo(
    () => [
      ...STATIC,
      ...saved.map(
        (s): FsFile => ({
          type: 'image',
          path: `${s.folder}/${s.name}`,
          name: s.name,
          folder: s.folder,
          bytes: s.image.meta.bytes,
          created: new Date(s.at),
          modified: new Date(s.at),
          image: s.image,
        }),
      ),
    ],
    [saved],
  )
}

/** Nazwa pliku zapisanego z internetu: bez znaków zakazanych w Windows, z rozszerzeniem .jpg. */
export const INVALID_NAME = /[\\/:*?"<>|]/
export const withExtension = (name: string) => (/\.jpe?g$/i.test(name.trim()) ? name.trim() : `${name.trim()}.jpg`)

export function useFile(path: string | undefined): FsFile | undefined {
  const files = useFiles()
  return path ? files.find((f) => f.path === path) : undefined
}

/** liczby jak w Windows: „2 455”, także czterocyfrowe */
const nf = (n: number, digits = 0) =>
  n.toLocaleString('pl-PL', { maximumFractionDigits: digits, minimumFractionDigits: digits, useGrouping: 'always' })

/** Rozmiar w kolumnie Eksploratora: „2 455 KB”. */
export const sizeKb = (bytes: number) => `${nf(Math.max(1, Math.ceil(bytes / 1024)))} KB`

/** Rozmiar we Właściwościach: „2,39 MB (2 513 408 bajtów)”. */
export function sizeLong(bytes: number) {
  const unit = bytes >= 1024 * 1024 ? { n: bytes / 1024 / 1024, u: 'MB' } : bytes >= 1024 ? { n: bytes / 1024, u: 'KB' } : { n: bytes, u: 'bajtów' }
  return `${nf(unit.n, unit.u === 'bajtów' ? 0 : 2)} ${unit.u} (${nf(bytes)} bajtów)`
}

/** Data w kolumnie Eksploratora: „17.12.2026 18:49”. */
export const dateShort = (d: Date) =>
  `${d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' })} ${d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}`

/** Data we Właściwościach: „17 grudnia 2026, 18:49:12”. */
export const dateLong = (d: Date) =>
  `${d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}, ${d.toLocaleTimeString('pl-PL')}`
