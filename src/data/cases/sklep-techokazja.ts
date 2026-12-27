import type { Case } from '../../game/types'
import { ev } from './evidence'

export const sklepTechokazja: Case = {
  id: 'sklep-techokazja',
  title: 'Telefon 35% taniej',
  brief: 'Czytelnik chce kupić telefon w sklepie TechOkazja24. Na stronie jest ocena 4,8 i miejsce pierwsze w rankingu. Pyta, czy może spokojnie zrobić przelew.',
  claim: 'Sprawdź, czy sklep TechOkazja24 naprawdę wysyła towar, za który klienci zapłacili.',
  material: {
    kind: 'article',
    site: 'TechOkazja24',
    url: 'techokazja24.pl',
    headline: 'Nova X9 128 GB: 1690 zł zamiast 2599 zł',
    lead: 'Najnowsze telefony 35% taniej niż u konkurencji. Ocena klientów 4,8/5. Wysyłka w 24 godziny.',
    image: { file: 'nova_x9.jpg', art: 'smartfon', alt: 'Telefon Nova X9 z przodu i z tyłu', meta: { width: 1600, height: 1000, bytes: 142_000 } },
  },
  difficulty: 3,
  tags: ['kupione-opinie', 'sklep'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('tech-ocena', 'registry', 'trafny', 'Prawdziwa ocena na Trustpilot to 2,1, a nie 4,8', 'Widżet na stronie sklepu to zwykły obrazek, który nie prowadzi do opinii.', 'trustpilot:techokazja24:ocena'),
    ev('tech-trzy-dni', 'registry', 'trafny', '180 opinii z 5 gwiazdkami dodano w 3 dni, z kont z jedną opinią', 'Tak wyglądają opinie kupione, żeby przykryć skargi.', 'trustpilot:techokazja24:trzy-dni'),
    ev('tech-brak-towaru', 'registry', 'trafny', 'Starsze opinie opisują to samo: wpłata i brak towaru', 'Piszą to osoby z historią opinii, niezależnie od siebie.', 'trustpilot:techokazja24:brak-towaru'),
    ev('tech-nip', 'registry', 'trafny', 'NIP ze strony należy do firmy budowlanej z innego miasta', 'Sklep podaje cudze dane, więc nie wiadomo, komu się płaci.', 'ceidg:9590001488'),
    ev('tech-przelew', 'google-search', 'slaby', 'Można zapłacić tylko przelewem', 'To zły znak, bo przelewu nie da się cofnąć, ale uczciwe małe sklepy też tak robią.', 'strona:techokazja24.pl/kontakt:przelew'),
    ev('tech-cena', 'google-search', 'slaby', 'Ceny są 35% niższe niż gdzie indziej', 'Podejrzane, ale wyprzedaże się zdarzają.', 'strona:techokazja24.pl:cena'),
    ev('tech-zdjecia', 'google-search', 'bledny', 'Telefony na zdjęciach są prawdziwe', 'To zdjęcia producenta, których używa każdy sklep.', 'strona:techokazja24.pl:zdjecie'),
    ev('tech-ranking', 'google-search', 'bledny', 'Ranking „10 najlepszych sklepów” stawia go na pierwszym miejscu', 'Na dole jest dopisek „materiał sponsorowany”: sklep zapłacił za ten tekst.', 'strona:top-zakupy-online.pl:ranking'),
  ],
  explanation: 'To oszustwo: sklep bierze przelewy i nie wysyła towaru. Ocena 4,8 to obrazek, a na Trustpilot kupiono 180 pochwał w trzy dni, żeby przykryć skargi. NIP należy do murarza, który nic o tym nie wie.',
  tip: 'Opinii nie sprawdzaj na stronie sklepu, tylko na Trustpilot, i patrz na daty. Wpisz NIP ze strony do CEIDG lub KRS i zobacz, czyj jest.',
  timeLimitSec: 420,
  virality: { shares: 540, perMinute: 45 },
}
