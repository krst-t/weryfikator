import type { Case } from '../../game/types'

export const biletyPodwyzka: Case = {
  id: 'bilety-podwyzka',
  title: 'Droższe bilety komunikacji miejskiej',
  brief:
    'Ten wpis wywołał burzę w komentarzach. Połowa ludzi pisze, że to fejk. Sprawdź, jak jest naprawdę.',
  claim: 'Sprawdź, czy od stycznia bilet jednorazowy kosztuje 5,20 zł.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Ania z Kamieńca',
    handle: '@ania_kamieniec',
    posted: '3 godz.',
    url: 'x.com/ania_kamieniec/status/1868021455120113',
    authorUrl: 'x.com/ania_kamieniec',
    text: 'Serio?! Od stycznia bilet jednorazowy w Kamieńcu ma kosztować 5,20 zł zamiast 4,40. Ktoś wie, czy to nie jakiś fejk?',
    reactions: 540,
    comments: 212,
  },
  difficulty: 1,
  tags: ['instytucja', 'prawda'],
  correctVerdict: 'prawda',
  evidence: [
    { id: 'bilety-uchwala', tool: 'google-search', label: 'Uchwała rady miasta z 28 listopada podnosi cenę biletu do 5,20 zł', grade: 'trafny', reason: 'Uchwała to źródło: ustala nową cenę biletu.' },
    { id: 'bilety-cennik', tool: 'wayback-machine', label: 'Cennik przewoźnika miejskiego zmieniony 2 grudnia', grade: 'trafny', reason: 'Przewoźnik zmienił cennik zgodnie z uchwałą.' },
    { id: 'bilety-fejk', tool: 'google-search', label: 'Wpis na grupie: „to fejk, ceny się nie zmieniają”', grade: 'bledny', reason: 'Autor wpisu nie podaje żadnego źródła.' },
  ],
  explanation:
    'Podwyżka jest prawdziwa: rada miasta przegłosowała ją w listopadzie, a przewoźnik opublikował nowy cennik. Komentarze o „fejku” nie podawały żadnych źródeł.',
  tip: 'Nie każda zaskakująca informacja jest fałszywa. Gdy się da, sięgnij do źródła: uchwały, komunikatu albo oficjalnego cennika.',
  timeLimitSec: 300,
  virality: { shares: 860, perMinute: 60 },
}
