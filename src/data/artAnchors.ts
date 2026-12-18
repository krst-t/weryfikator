import type { ArtId } from '../game/types'

/** Prostokąt w układzie rysunku 400 × 250 (src/data/artSize.ts): x, y, szerokość, wysokość. */
export type ArtBox = [number, number, number, number]

/**
 * Kotwice „obszar obrazu”: fragmenty ilustracji, których wycinek może być dowodem (np. dłoń z sześcioma palcami).
 * Ilustracja rysuje je jako niewidoczne prostokąty wszędzie, gdzie jest w pełnym widoku
 * (zgłoszenie w Komunikatorze, strona, Zdjęcia, Lens), a nie w przyciętym podglądzie wycinka.
 */
export const ART_ANCHORS: Partial<Record<ArtId, { anchor: string; box: ArtBox }[]>> = {
  flood: [{ anchor: 'obraz:flood:samochod', box: [136, 172, 108, 28] }],
}
