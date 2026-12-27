import type { Case } from '../../game/types'
import { ev } from './evidence'

export const pasy60Procent: Case = {
  id: 'pasy-60-procent',
  title: '60% zabitych kierowców miało zapięte pasy',
  brief: 'Ta grafika podaje prawdziwą liczbę z raportu policji i przekonuje ludzi, żeby nie zapinali pasów. Coś tu nie gra w rozumowaniu. Znajdź raport i przelicz to na spokojnie.',
  claim: 'Sprawdź, czy ta liczba dowodzi, że pasy nie ratują życia.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Wolność za kółkiem',
    posted: '7 godz.',
    url: 'www.facebook.com/wolnosc.za.kolkiem/posts/3021',
    text: 'Większość zabitych kierowców MIAŁA zapięte pasy! Sami policzcie, czy to ratuje życie. Dane z raportu policji.',
    image: { file: 'pasy_60.jpg', art: 'pasy-grafika', alt: 'Grafika: 60% zabitych kierowców w powiecie miało zapięte pasy, źródło: raport policji 2025', meta: { width: 1080, height: 675, bytes: 72_000 } },
    reactions: 3100,
    comments: 940,
  },
  difficulty: 3,
  tags: ['blad-rozumowania', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('pasy-95', 'google-search', 'trafny', 'Pasy zapina 95% kierowców', 'Gdyby pasy nic nie dawały, zapiętych wśród zabitych byłoby 95%, a nie 60%.', 'strona:krbrd.gov.pl/badania/pasy:95', 'google:krbrd.gov.pl/badania/pasy'),
    ev('pasy-ryzyko', 'calculator', 'trafny', 'Kalkulator: niezapięci giną ponad 12 razy częściej', 'Po uwzględnieniu, ilu ludzi zapina pasy, ta sama statystyka mówi coś odwrotnego.', 'kalkulator:pasy-ryzyko'),
    ev('pasy-autorzy', 'google-search', 'trafny', 'Autorzy raportu piszą, że taki wniosek jest błędny', 'Ci, którzy zebrali dane, przewidzieli ten błąd i przed nim ostrzegają.', 'strona:policja/raport-2025:uwaga-autorow'),
    ev('pasy-jeden-powiat', 'google-search', 'slaby', 'Dane dotyczą jednego powiatu i jednego roku', 'Mała próba to dobre zastrzeżenie, ale nie wyjaśnia, na czym polega błąd.', 'strona:policja/raport-2025:jeden-powiat'),
    ev('pasy-raport-60', 'google-search', 'bledny', 'Raport potwierdza 60%', 'Liczby nikt nie kwestionuje; fałszywy jest wniosek.', 'strona:policja/raport-2025:60-procent'),
    ev('pasy-zebra', 'google-search', 'bledny', 'Kierowca pisze, że pas złamał mu żebra', 'Jeden przypadek niczego nie pokazuje, a bez pasa skończyłoby się pewnie gorzej.', 'strona:facebook.com/wolnosc.za.kolkiem/posts/3021:zebra'),
  ],
  explanation: 'To manipulacja: 60% jest prawdziwe, wniosek nie. Pasy zapina 95% kierowców, więc zapiętych musi być dużo także wśród zabitych. Garstka niezapiętych, czyli 5%, to aż 40% ofiar.',
  tip: 'Gdy słyszysz „większość chorych (zabitych, oszukanych) robiła X”, zapytaj, ilu ludzi w ogóle robi X. Bez tej liczby procent nic nie znaczy.',
  timeLimitSec: 420,
  virality: { shares: 4700, perMinute: 300 },
}
