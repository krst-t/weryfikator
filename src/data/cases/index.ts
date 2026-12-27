import type { Case, Evidence } from '../../game/types'
import { biletyPodwyzka } from './bilety-podwyzka'
import { bonEnergetyczny } from './bon-energetyczny'
import { kotyWTramwajach } from './koty-w-tramwajach'
import { powodzKamieniec } from './powodz-kamieniec'
import { burmistrzZrzut } from './burmistrz-zrzut'
import { dzikWGalerii } from './dzik-w-galerii'
import { doplataDoPaczki } from './doplata-do-paczki'
import { bankCyrylica } from './bank-cyrylica'
import { fakturaZaKrzesla } from './faktura-za-krzesla'
import { twojeDaneWyciekly } from './twoje-dane-wyciekly'
import { nowyNumerCorki } from './nowy-numer-corki'
import { kodQrParkometr } from './kod-qr-parkometr'
import { pracaZaLajki } from './praca-za-lajki'
import { nagranieZKamerki } from './nagranie-z-kamerki'
import { wylaczenie3g } from './wylaczenie-3g'
import { alertRcb } from './alert-rcb'
import { rodzinnaPracownia } from './rodzinna-pracownia'
import { sklepTechokazja } from './sklep-techokazja'
import { sklepSzprycha } from './sklep-szprycha'
import { prezenterInwestycja } from './prezenter-inwestycja'
import { sluchawkiMinus70 } from './sluchawki-minus-70'
import { zakazGotowki } from './zakaz-gotowki'
import { paragonGrozy } from './paragon-grozy'
import { glikostopKrople } from './glikostop-krople'
import { pasy60Procent } from './pasy-60-procent'
import { czekoladaOdchudza } from './czekolada-odchudza'
import { wodaColi } from './woda-coli'
import { lekPresolan } from './lek-presolan'
import { zorzaNadKamiencem } from './zorza-nad-kamiencem'
import { emeryciKlip } from './emeryci-klip'
import { wykresBezrobocie } from './wykres-bezrobocie'
import { osrodek300Procent } from './osrodek-300-procent'
import { czolgiNaGranice } from './czolgi-na-granice'
import { nalotZTelefonu } from './nalot-z-telefonu'
import { poselStrazacy } from './posel-strazacy'
import { konZChleba } from './kon-z-chleba'
import { dymNadFabryka } from './dym-nad-fabryka'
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
  // etap 5: zdrowie, liczby, polityka, nagrania (21–25, 28–33, 35, 43, 46)
  glikostopKrople,
  pasy60Procent,
  czekoladaOdchudza,
  wodaColi,
  lekPresolan,
  zorzaNadKamiencem,
  emeryciKlip,
  wykresBezrobocie,
  osrodek300Procent,
  czolgiNaGranice,
  nalotZTelefonu,
  poselStrazacy,
  konZChleba,
  dymNadFabryka,
  // etap 4: sklepy, reklamy, pieniądze (11–15, 18, 19)
  rodzinnaPracownia,
  sklepTechokazja,
  sklepSzprycha,
  prezenterInwestycja,
  sluchawkiMinus70,
  zakazGotowki,
  paragonGrozy,
  // etap 3: SMS-y i maile (PLAN_SPRAWY.md: 1–10)
  doplataDoPaczki,
  bankCyrylica,
  fakturaZaKrzesla,
  twojeDaneWyciekly,
  nowyNumerCorki,
  kodQrParkometr,
  pracaZaLajki,
  nagranieZKamerki,
  wylaczenie3g,
  alertRcb,
]

export const CASE_BY_ID: Record<string, Case> = Object.fromEntries(CASES.map((c) => [c.id, c]))

/** Kotwice w treści, których wycinek jest tym dowodem. */
export const anchorsOf = (e: Evidence): string[] => e.anchors ?? [e.id]

/** Dowód sprawy, który wskazuje kotwica (ta sama kotwica w innej sprawie może znaczyć co innego albo nic). */
export const evidenceAt = (c: Case, anchor: string | null): Evidence | undefined =>
  anchor ? c.evidence.find((e) => anchorsOf(e).includes(anchor)) : undefined
