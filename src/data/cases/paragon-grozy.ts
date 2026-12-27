import type { Case } from '../../game/types'
import { ev } from './evidence'

export const paragonGrozy: Case = {
  id: 'paragon-grozy',
  title: 'Paragon grozy: 486 zł za rybę',
  brief: 'Internet kocha „paragony grozy”, a ten bije rekordy. Smażalnia dostaje groźby. Przyjrzyj się zdjęciu i sprawdź, co naprawdę było na rachunku. Przyda Ci się kalkulator.',
  claim: 'Sprawdź, czy 486 zł zapłacono za jedną porcję ryby z frytkami.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Robert Turysta',
    posted: '1 dzień',
    url: 'www.facebook.com/robert.turysta/posts/9004',
    text: '486 zł za JEDNĄ rybę z frytkami!!! Smażalnia „Mewa” w Jastrzębinie, omijajcie z daleka!',
    image: { file: 'paragon_mewa.jpg', art: 'paragon-dol', alt: 'Dół paragonu: dorsz z frytkami, suma 486,00 zł. Góra kartki jest zagięta', meta: { width: 1200, height: 750, bytes: 133_700 } },
    reactions: 8800,
    comments: 2300,
  },
  difficulty: 1,
  tags: ['przyciety-kadr', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('paragon-caly', 'google-search', 'trafny', 'Cały paragon: 4 obiady, napoje, zupy i desery', 'Autor pokazał tylko dół rachunku za cztery osoby.', 'strona:facebook.com/robert.turysta/posts/9004:caly-paragon'),
    ev('paragon-menu', 'google-search', 'trafny', 'Menu smażalni: dorsz z frytkami kosztuje 62 zł', 'Cena jednej porcji jest osiem razy niższa niż kwota z posta.', 'strona:smazalnia-mewa.pl/menu:dorsz'),
    ev('paragon-kalkulator', 'calculator', 'trafny', 'Pozycje z paragonu dają razem 486 zł, czyli 121,50 zł na osobę', 'Rachunek się zgadza i wychodzi zwykła cena obiadu z deserem.', 'kalkulator:486-na-4'),
    ev('paragon-zagiety', 'observation', 'slaby', 'Na zdjęciu widać zagiętą górę paragonu', 'To ważny sygnał, że coś ukryto, ale nie mówi, co tam było.', 'obraz:paragon-dol:zagiecie'),
    ev('paragon-drogo', 'google-maps', 'bledny', 'Opinia w Mapach Google: „drogo”', 'To czyjeś odczucie, bez związku z tym rachunkiem.', 'mapy:mewa:drogo'),
    ev('paragon-2023', 'google-search', 'bledny', 'Artykuł o „paragonie grozy” z 2023 roku', 'Inny lokal, inne miasto i inny rok.', 'strona:kurier-nadmorski.pl/paragon-2023:lead'),
  ],
  explanation: 'To manipulacja: paragon i kwota są prawdziwe, ale zapłaciły cztery osoby za obiad z zupą, napojami i deserem. Autor zagiął górę kartki, żeby tego nie było widać.',
  tip: 'Przy zdjęciu dokumentu pytaj, czego na nim nie widać. Szukaj całości w komentarzach i porównaj cenę z menu.',
  timeLimitSec: 300,
  virality: { shares: 15600, perMinute: 800 },
}
