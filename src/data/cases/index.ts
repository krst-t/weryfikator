import type { Case, Evidence } from '../../game/types'
import { biletyPodwyzka } from './bilety-podwyzka'
import { bonEnergetyczny } from './bon-energetyczny'
import { kotyWTramwajach } from './koty-w-tramwajach'
import { powodzKamieniec } from './powodz-kamieniec'
import { burmistrzZrzut } from './burmistrz-zrzut'
import { dzikWGalerii } from './dzik-w-galerii'
import { bialyBus } from './bialy-bus'
import { bonyKoszyk } from './bony-koszyk'
import { glosowkaPielegniarki } from './glosowka-pielegniarki'
import { kawalerka1100 } from './kawalerka-1100'
import { maturaMatematyka } from './matura-matematyka'
import { meteorytPodKamiencem } from './meteoryt'
import { ptaki5g } from './ptaki-5g'
import { wyboryDwaDni } from './wybory-dwa-dni'
import { zbiorkaOperacja } from './zbiorka-operacja'
import { bombaNaBudowie } from './bomba-na-budowie'
import { doplataDoPieca } from './doplata-do-pieca'
import { kinoWisla } from './kino-wisla'
import { sciezkaRowerowa } from './sciezka-rowerowa'
import { oplataZaLawke } from './oplata-za-lawke'
import { pumaPodMiastem } from './puma-pod-miastem'
import { ratuszRozowy } from './ratusz-rozowy'
import { zaginionaNastolatka } from './zaginiona-nastolatka'
import { jutroBezLekcji } from './jutro-bez-lekcji'
import { zakazGrillowania } from './zakaz-grillowania'

/**
 * Pula spraw: każda sprawa w osobnym pliku w tym folderze.
 * Na jedną zmianę gra losuje GAME_CONFIG.casesPerShift spraw z tej puli.
 */
export const CASES: Case[] = [
  powodzKamieniec,
  bonEnergetyczny,
  biletyPodwyzka,
  kotyWTramwajach,
  // etap 2, sprawy próbne (PLAN_SPRAWY.md: 39, 37, 51)
  jutroBezLekcji,
  burmistrzZrzut,
  zakazGrillowania,
  // etap 2, paczka 1 (PLAN_SPRAWY.md: 40, 41, 44, 45, 47)
  pumaPodMiastem,
  zaginionaNastolatka,
  oplataZaLawke,
  ratuszRozowy,
  dzikWGalerii,
  // etap 2, paczka 2 (PLAN_SPRAWY.md: 36, 42, 48, 49, 50)
  sciezkaRowerowa,
  bialyBus,
  kinoWisla,
  bombaNaBudowie,
  doplataDoPieca,
  // etap 2, paczka 3 (PLAN_SPRAWY.md: 16, 17, 20, 26, 27, 34, 38, 52)
  bonyKoszyk,
  zbiorkaOperacja,
  kawalerka1100,
  ptaki5g,
  glosowkaPielegniarki,
  wyboryDwaDni,
  maturaMatematyka,
  meteorytPodKamiencem,
]

export const CASE_BY_ID: Record<string, Case> = Object.fromEntries(CASES.map((c) => [c.id, c]))

/** Kotwice w treści, których wycinek jest tym dowodem. */
export const anchorsOf = (e: Evidence): string[] => e.anchors ?? [e.id]

/** Dowód sprawy, który wskazuje kotwica (ta sama kotwica w innej sprawie może znaczyć co innego albo nic). */
export const evidenceAt = (c: Case, anchor: string | null): Evidence | undefined =>
  anchor ? c.evidence.find((e) => anchorsOf(e).includes(anchor)) : undefined
