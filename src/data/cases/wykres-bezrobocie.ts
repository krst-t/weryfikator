import type { Case } from '../../game/types'
import { ev } from './evidence'

export const wykresBezrobocie: Case = {
  id: 'wykres-bezrobocie',
  title: 'Wykres, na którym bezrobocie „wystrzeliło”',
  brief: 'Słupek na tym wykresie jest pięć razy wyższy niż rok temu i robi wrażenie. Przyjrzyj się osi, a potem znajdź dane, z których powstał.',
  claim: 'Sprawdź, czy bezrobocie w Kamieńcu gwałtownie wzrosło, tak jak pokazuje wykres.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Prawdziwa Gospodarka',
    handle: '@prawdziwa_gospodarka',
    posted: '10 godz.',
    url: 'x.com/prawdziwa_gospodarka/status/1868390011827455',
    text: 'Bezrobocie w Kamieńcu WYSTRZELIŁO! Zobaczcie sami, słupek mówi wszystko 👇',
    image: { file: 'wykres_bezrobocie.jpg', art: 'wykres-bezrobocie', alt: 'Wykres: bezrobocie 5,1% w 2025 i 5,5% w 2026, oś zaczyna się od 5,0%', meta: { width: 1200, height: 750, bytes: 61_000 } },
    reactions: 2100,
    comments: 330,
  },
  difficulty: 2,
  tags: ['ucieta-os', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('wykres-os', 'observation', 'trafny', 'Oś wykresu zaczyna się od 5,0%, a nie od zera', 'Ucięta oś zamienia małą różnicę w słupek pięć razy wyższy.', 'obraz:wykres-bezrobocie:os'),
    ev('wykres-gus', 'public-data', 'trafny', 'Dane GUS: wzrost z 5,1% do 5,5%, czyli o 0,4 punktu', 'Wzrost jest niewielki i nie ma mowy o „wystrzeleniu”.', 'dane:bezrobocie:2026'),
    ev('wykres-lata', 'public-data', 'trafny', 'W latach 2021–2024 bezrobocie było wyższe niż teraz', 'Wykres pomija te lata, bo zepsułyby wrażenie.', 'dane:bezrobocie:poprzednie-lata'),
    ev('wykres-zrodlo', 'google-search', 'slaby', 'Na wykresie nie ma źródła danych', 'To powód do ostrożności, ale same liczby okazały się prawdziwe.', 'strona:x.com/prawdziwa_gospodarka:brak-zrodla'),
    ev('wykres-liczby', 'observation', 'bledny', 'Liczby nad słupkami zgadzają się z danymi GUS', 'Liczby są prawdziwe, myli rysunek.', 'obraz:wykres-bezrobocie:slupki'),
    ev('wykres-hutnik', 'google-search', 'bledny', 'Duży zakład zwolnił 80 osób', 'To prawda, ale nie usprawiedliwia wykresu, który przesadza pięciokrotnie.', 'strona:kamieniec24.pl/hutnik-zwolnienia:lead'),
  ],
  explanation: 'To manipulacja: liczby są prawdziwe, a rysunek kłamie. Oś zaczyna się od 5%, więc wzrost o 0,4 punktu wygląda jak pięciokrotny. Cztery poprzednie lata, gdy bezrobocie było wyższe, autor pominął.',
  tip: 'Przy wykresie najpierw spójrz na oś: od jakiej liczby się zaczyna. Potem zapytaj, czemu pokazano akurat te lata.',
  timeLimitSec: 360,
  virality: { shares: 1600, perMinute: 120 },
}
