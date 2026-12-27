import type { Case } from '../../game/types'
import { ev } from './evidence'

export const zorzaNadKamiencem: Case = {
  id: 'zorza-nad-kamiencem',
  title: 'Zorza polarna nad Kamieńcem',
  brief: 'Przepiękne zdjęcie, a pod nim same komentarze „to AI”. Wykrywacz też tak twierdzi. Autor się broni i udostępnił oryginalny plik. Sprawdź, kto ma rację.',
  claim: 'Sprawdź, czy wczoraj w nocy nad Kamieńcem naprawdę było widać zorzę ze zdjęcia.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Nocne Kadry',
    handle: '@nocne_kadry',
    posted: '11 godz.',
    url: 'x.com/nocne_kadry/status/1868433019922740',
    authorUrl: 'x.com/nocne_kadry',
    text: 'Zorza nad Mostem Kamiennym, wczoraj około 22:40. Oryginał na mojej stronie: nocne-kadry.pl/zorza-most-kamienny',
    image: { file: 'zorza_x.jpg', art: 'zorza', alt: 'Zielono-różowa zorza nad mostem', meta: { width: 2048, height: 1280, bytes: 402_000 } },
    reactions: 7300,
    comments: 512,
  },
  difficulty: 2,
  tags: ['za-ladne', 'zdjecie'],
  correctVerdict: 'prawda',
  evidence: [
    ev('zorza-kp', 'google-search', 'trafny', 'Dane: tej nocy była silna burza geomagnetyczna, Kp 8', 'Przy takiej aktywności zorzę widać w całej Polsce.', 'strona:pogoda-kosmiczna.pl/dzis:kp8', 'google:pogoda-kosmiczna.pl/dzis'),
    ev('zorza-kamera', 'google-search', 'trafny', 'Kamera miejska pokazuje to samo niebo o 22:40', 'Niezależna kamera nagrała tę samą zorzę w tym samym miejscu.', 'strona:kamieniec.gov.pl/kamery:most-2240'),
    ev('zorza-exif', 'file-properties', 'trafny', 'Oryginalny plik ma datę 16.12.2026, 22:41, aparat i czas naświetlania 8 s', 'Metadane zgadzają się z opisem i tłumaczą mocne kolory.', 'exif:zorza_oryginal.jpg:taken'),
    ev('zorza-inne', 'google-search', 'slaby', 'Zorzę widziano też w innych miastach', 'Potwierdza zjawisko, ale nie to konkretne zdjęcie.', 'strona:swiat-w-skrocie.pl/zorza:inne-miasta'),
    ev('zorza-ai', 'ai-detector', 'bledny', 'Wykrywacz AI: 71%', 'Nocne zdjęcia z długim czasem naświetlania często mylą takie programy.', 'ai:zorza'),
    ev('zorza-balkon', 'google-search', 'bledny', 'Komentarz: „wyszedłem i nic nie widziałem”', 'Aparat przez 8 sekund zbiera więcej światła niż oko, a z balkonu nie widać całego nieba.', 'strona:x.com/nocne_kadry:nic-nie-widzialem'),
  ],
  explanation: 'To prawda: tej nocy była silna burza geomagnetyczna, a kamera na moście zarejestrowała tę samą zorzę. Oryginalny plik ma datę i ustawienia aparatu. Kolory są mocne, bo aparat naświetlał 8 sekund.',
  tip: 'Wykrywacz AI podaje przypuszczenie, a nie dowód. Poproś autora o oryginalny plik i poszukaj drugiego ujęcia tego samego miejsca.',
  timeLimitSec: 360,
  virality: { shares: 2600, perMinute: 180 },
}
