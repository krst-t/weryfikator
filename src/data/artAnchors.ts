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
  'lek-pudelko': [{ anchor: 'obraz:lek-pudelko:seria', box: [66, 156, 150, 24] }],
  'wykres-bezrobocie': [
    { anchor: 'obraz:wykres-bezrobocie:os', box: [22, 48, 60, 176] },
    { anchor: 'obraz:wykres-bezrobocie:slupki', box: [108, 44, 226, 170] },
  ],
  'pociag-czolgi': [{ anchor: 'obraz:pociag-czolgi:drzewa', box: [0, 62, 400, 92] }],
  nalot: [{ anchor: 'obraz:nalot:licznik', box: [344, 216, 56, 34] }],
  'kon-z-chleba': [
    { anchor: 'obraz:kon-z-chleba:dlon', box: [170, 150, 72, 44] },
    { anchor: 'obraz:kon-z-chleba:szyld', box: [18, 14, 174, 38] },
  ],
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
