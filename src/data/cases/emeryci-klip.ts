import type { Case } from '../../game/types'
import { ev } from './evidence'

export const emeryciKlip: Case = {
  id: 'emeryci-klip',
  title: '„Emeryci mnie nie obchodzą”',
  brief: 'Sześć sekund nagrania i burza w całym mieście. Burmistrz faktycznie wypowiada te słowa, widać to i słychać. Znajdź całe nagranie i posłuchaj, co było przed nimi.',
  claim: 'Sprawdź, czy burmistrz powiedział, że emeryci go nie obchodzą.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Kamieniec bez cenzury',
    posted: '1 dzień',
    url: 'www.facebook.com/kamieniec.bez.cenzury/posts/711',
    text: 'Oto co burmistrz Lis myśli o naszych rodzicach i dziadkach. Udostępnijcie każdemu seniorowi! [nagranie 0:06: „…emeryci mnie nie obchodzą…”]',
    image: { file: 'burmistrz_miniatura.jpg', art: 'sesja-przyciete', alt: 'Burmistrz przy mównicy z napisem „Rada Miasta”', meta: { width: 1280, height: 800, bytes: 176_000 } },
    video: true,
    reactions: 4400,
    comments: 1200,
  },
  difficulty: 2,
  tags: ['wyrwane-z-kontekstu', 'polityka'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('klip-pelne', 'video', 'trafny', 'Pełne nagranie: „Nie mogę powiedzieć, że emeryci mnie nie obchodzą”', 'Klip ucina początek zdania i odwraca jego sens.', 'wideo:sesja-xix:cale-zdanie'),
    ev('klip-protokol', 'google-search', 'trafny', 'Protokół z sesji zawiera całe zdanie', 'Oficjalny zapis potwierdza, że burmistrz mówił coś przeciwnego.', 'strona:bip.kamieniec.gov.pl/sesje/xix/protokol:zdanie'),
    ev('klip-sowa', 'google-lens', 'trafny', 'Klip pierwszy opublikował kontrkandydat, już przycięty', 'Osoba, która zyskuje na oburzeniu, puściła w obieg wersję bez początku.', 'lens:x.com/wiktor_sowa:pierwszy', 'profil:x.com/wiktor_sowa:kandydat'),
    ev('klip-przeskok', 'google-search', 'slaby', 'Obraz na początku klipu przeskakuje', 'To ślad cięcia, ale nie mówi, co wycięto.', 'strona:facebook.com/kamieniec.bez.cenzury/posts/711:przeskok'),
    ev('klip-milczenie', 'google-search', 'bledny', 'Burmistrz nie odpowiedział na pytania o klip', 'Milczenie to nie przyznanie się.', 'strona:kamieniec24.pl/burmistrz-nie-odpowiada:brak'),
    ev('klip-znizki', 'google-search', 'bledny', 'Dwa lata temu radni zmniejszyli zniżki dla seniorów', 'To prawda, ale nie dowodzi, że padły takie słowa.', 'strona:kamieniec24.pl/znizki-senior:2024'),
  ],
  explanation: 'To manipulacja: burmistrz wypowiedział te cztery słowa, ale w zdaniu „Nie mogę powiedzieć, że emeryci mnie nie obchodzą”. Obcięcie początku odwróciło sens. Klip wypuścił jego rywal w wyborach.',
  tip: 'Krótki klip to sygnał, żeby poszukać całości. Nagrania i protokoły z sesji rady są w BIP każdego miasta.',
  timeLimitSec: 360,
  virality: { shares: 5900, perMinute: 390 },
}
