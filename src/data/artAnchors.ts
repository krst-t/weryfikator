import type { ArtId } from '../game/types'

/** Prostokąt w układzie rysunku 400 × 250 (src/data/artSize.ts): x, y, szerokość, wysokość. */
export type ArtBox = [number, number, number, number]

/**
 * Kotwice „obszar obrazu”: fragmenty ilustracji, których wycinek może być dowodem (np. dłoń z sześcioma palcami).
 * Ilustracja rysuje je jako niewidoczne prostokąty wszędzie, gdzie jest w pełnym widoku
 * (zgłoszenie w Komunikatorze, strona, Zdjęcia, Lens), a nie w przyciętym podglądzie wycinka.
 */
export const ART_ANCHORS: Partial<Record<ArtId, { anchor: string; box: ArtBox }[]>> = {
  'paragon-dol': [{ anchor: 'obraz:paragon-dol:zagiecie', box: [104, 62, 192, 40] }],
  parkometr: [
    { anchor: 'obraz:parkometr:herb', box: [148, 66, 108, 24] },
    { anchor: 'obraz:parkometr:naklejka', box: [146, 92, 114, 76] },
  ],
  flood: [{ anchor: 'obraz:flood:samochod', box: [136, 172, 108, 28] }],
  // całe zdjęcie: nie ma na nim nic do porównania wielkości
  puma: [{ anchor: 'obraz:puma:zdjecie', box: [0, 0, 400, 250] }],
  'bus-szkola': [{ anchor: 'obraz:bus-szkola:bus', box: [66, 146, 228, 92] }],
  'ulotka-piec': [{ anchor: 'obraz:ulotka-piec:adres', box: [20, 186, 360, 44] }],
  'koszyk-konkurs': [{ anchor: 'obraz:koszyk-konkurs:znaczek', box: [276, 40, 32, 30] }],
  // cała grafika: nie ma na niej numeru przepisu
  'grafika-matura': [{ anchor: 'obraz:grafika-matura:calosc', box: [0, 0, 400, 250] }],
  bolid: [{ anchor: 'obraz:bolid:godzina', box: [8, 8, 164, 18] }],
  'zrzut-dziennik': [{ anchor: 'obraz:zrzut-dziennik:komunikat', box: [14, 48, 372, 186] }],
  'zrzut-artykul': [{ anchor: 'obraz:zrzut-artykul:podpis', box: [150, 200, 130, 20] }],
  'zrzut-wpis': [{ anchor: 'obraz:zrzut-wpis:herb', box: [12, 12, 52, 64] }],
}
