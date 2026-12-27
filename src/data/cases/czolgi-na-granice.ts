import type { Case } from '../../game/types'
import { ev } from './evidence'

export const czolgiNaGranice: Case = {
  id: 'czolgi-na-granice',
  title: 'Czołgi jadą na granicę',
  brief: 'To nagranie wywołało panikę, ludzie robią zapasy. Czołgi są prawdziwe, stacja też. Zatrzymaj klatkę, przyjrzyj się jej i sprawdź, kiedy to nakręcono. Mamy grudzień, pamiętaj.',
  claim: 'Sprawdź, czy nagranie pokazuje czołgi jadące dziś rano na granicę.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Alarm 24',
    handle: '@alarm_24_pl',
    posted: '4 godz.',
    url: 'x.com/alarm_24_pl/status/1868401922710018',
    text: 'Dziś rano! Czołgi jadą na granicę, zaczyna się, a media nic nie mówią!',
    image: { file: 'czolgi_miniatura.jpg', art: 'pociag-czolgi', alt: 'Pociąg z czołgami na stacji Brzozów Gł., za nim zielone drzewa', meta: { width: 1280, height: 800, bytes: 204_000 } },
    video: true,
    reactions: 9100,
    comments: 2600,
  },
  difficulty: 2,
  tags: ['stare-nagranie', 'wojsko'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('czolgi-oryginal', 'google-lens', 'trafny', 'Klatka prowadzi do nagrania z 10 czerwca 2024 roku', 'Film ma dwa i pół roku, więc nie pokazuje dzisiejszego ranka.', 'lens:kolejowe-kadry.pl/brzozow-2024', 'tineye:kolejowe-kadry.pl/brzozow-2024'),
    ev('czolgi-cwiczenia', 'google-search', 'trafny', 'Artykuł z 2024 roku: transport jechał na zapowiedziane ćwiczenia', 'Wiadomo, dokąd i po co jechał ten pociąg: nie na granicę.', 'strona:swiat-w-skrocie.pl/letni-szlak:cwiczenia', 'google:swiat-w-skrocie.pl/2024/06/cwiczenia'),
    ev('czolgi-drzewa', 'observation', 'trafny', 'Drzewa na nagraniu są zielone, a jest grudzień', 'Liście na drzewach wykluczają, że film nakręcono dzisiaj.', 'obraz:pociag-czolgi:drzewa'),
    ev('czolgi-stacja', 'google-maps', 'slaby', 'Street View potwierdza, że to stacja Brzozów Główny', 'Miejsce się zgadza, ale teza dotyczy daty.', 'streetview:brzozow-gl:stacja'),
    ev('czolgi-milczenie', 'google-search', 'bledny', 'Wojsko nie skomentowało nagrania', 'Brak komentarza to nie potwierdzenie.', 'strona:swiat-w-skrocie.pl/wojsko:brak-komentarza'),
    ev('czolgi-styczen', 'google-search', 'bledny', 'W styczniu planowane są ćwiczenia', 'To inne wydarzenie, które dopiero się odbędzie.', 'strona:swiat-w-skrocie.pl/zimowy-szlak:styczen'),
  ],
  explanation: 'To manipulacja: prawdziwe nagranie transportu na ćwiczenia z czerwca 2024 roku podpisano jako dzisiejsze. Zdradzają to nawet zielone drzewa. Takie filmy wracają co kilka miesięcy, żeby straszyć.',
  tip: 'Zatrzymaj nagranie i obejrzyj tło: drzewa, ubrania, pogodę. Potem wrzuć klatkę do Google Lens i znajdź najstarszą wersję.',
  timeLimitSec: 360,
  virality: { shares: 13500, perMinute: 900 },
}
