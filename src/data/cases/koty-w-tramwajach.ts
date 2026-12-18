import type { Case } from '../../game/types'

export const kotyWTramwajach: Case = {
  id: 'koty-w-tramwajach',
  title: 'Zakaz kotów w tramwajach',
  brief:
    'Pani w komentarzach pisze, że to skandal, i zbiera podpisy pod petycją. Sprawdź, skąd jest ten tekst.',
  claim: 'Sprawdź, czy Kamieniec zakazuje kotów w tramwajach.',
  material: {
    kind: 'article',
    site: 'Głos Absurdu',
    url: 'glosabsurdu.pl/kamieniec-zakaz-kotow',
    headline: 'Kamieniec Nadrzeczny zakazuje kotów w tramwajach. Psy będą musiały zdać egzamin z kultury jazdy',
    lead: 'Radni tłumaczą, że koty zajmują najlepsze miejsca przy oknie i patrzą na pasażerów z wyższością.',
    image: {
      file: 'kot_tramwaj.jpg',
      art: 'cat-tram',
      alt: 'Kot siedzący na fotelu w tramwaju',
      meta: {
        width: 1920,
        height: 1280,
        bytes: 1_148_214,
        taken: '03.06.2021 11:12',
        make: 'Canon',
        model: 'Canon EOS 250D',
        software: 'GIMP 2.10.34',
        author: 'Redakcja Głosu Absurdu',
        fNumber: 'f/4',
        exposure: '1/200 s',
        iso: 400,
        focal: '35 mm',
        flash: 'Bez lampy błyskowej',
      },
    },
  },
  difficulty: 1,
  tags: ['satyra'],
  correctVerdict: 'satyra',
  evidence: [
    { id: 'koty-onas', tool: 'google-search', label: 'Zakładka „O nas”: Głos Absurdu to serwis satyryczny', grade: 'trafny', reason: 'Serwis sam pisze, że publikuje żarty.' },
    { id: 'koty-whois', tool: 'whois', label: 'Domena działa od 2014 roku, właścicielem jest wydawnictwo satyryczne', grade: 'trafny', reason: 'Właścicielem domeny jest wydawnictwo satyryczne.' },
    { id: 'koty-petycja', tool: 'google-search', label: 'Petycja „Nie dla zakazu kotów” ma 2 tys. podpisów', grade: 'bledny', reason: 'Petycja pokazuje tylko, że ktoś wziął żart na serio.' },
  ],
  explanation:
    'Tekst pochodzi z serwisu satyrycznego, który otwarcie pisze o sobie, że publikuje żarty. Problem zaczyna się, gdy ktoś udostępnia go bez tego kontekstu i czytelnicy biorą go na serio.',
  tip: 'Zanim się oburzysz, zajrzyj do zakładki „O nas” i sprawdź, czy serwis nie jest satyryczny.',
  timeLimitSec: 300,
  virality: { shares: 5200, perMinute: 300 },
}
