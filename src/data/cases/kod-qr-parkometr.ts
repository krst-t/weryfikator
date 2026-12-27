import type { Case } from '../../game/types'
import { ev } from './evidence'

export const kodQrParkometr: Case = {
  id: 'kod-qr-parkometr',
  title: 'Kod QR na parkometrze',
  brief: 'Kierowcy chwalą nowy, szybki sposób płacenia przy rynku. Jest kod QR i herb miasta, ale urząd niczego nie ogłaszał. Nie skanuj go swoim telefonem, w folderze „Linki i numery” masz dekoder.',
  claim: 'Sprawdź, czy kod QR na tym parkometrze prowadzi do oficjalnej płatności za parkowanie.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Damian Rak',
    posted: '2 godz.',
    url: 'www.facebook.com/groups/kierowcy-kamieniec/posts/3318',
    text: 'Na parkometrze przy rynku jest nowy kod QR, płaci się przez telefon. Ktoś korzystał? Wygodne to?',
    image: { file: 'parkometr_rynek.jpg', art: 'parkometr', alt: 'Parkometr nr 14 z naklejką „Zapłać szybciej!” i kodem QR', meta: { width: 1600, height: 1000, bytes: 320_410 } },
    reactions: 64,
    comments: 22,
  },
  difficulty: 2,
  tags: ['naklejka', 'qr'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('qr-adres', 'qr', 'trafny', 'Kod prowadzi do kamieniec-parking.site, a nie do serwisu miasta', 'Urząd używa domeny kamieniec.gov.pl; ta strona należy do kogoś innego.', 'qr:parkometr:adres'),
    ev('qr-lista', 'google-search', 'trafny', 'Miasto podaje trzy aplikacje do płacenia i tej strony wśród nich nie ma', 'Urząd pisze wprost, że nie prowadzi innych stron z płatnościami.', 'strona:kamieniec.gov.pl/parkowanie:aplikacje', 'google:kamieniec.gov.pl/parkowanie'),
    ev('qr-naklejka', 'observation', 'trafny', 'Na zdjęciu widać naklejkę przyklejoną krzywo na oryginalny kod', 'Ktoś zakleił prawdziwy kod: miasto wymieniłoby całą tabliczkę.', 'obraz:parkometr:naklejka'),
    ev('qr-whois', 'whois', 'slaby', 'Domenę zarejestrowano miesiąc temu', 'Nowa usługa miasta też mogłaby mieć nową domenę.', 'whois:kamieniec-parking.site:created'),
    ev('qr-streetview', 'google-maps', 'bledny', 'Na Street View z 2025 roku parkometr nie ma naklejki', 'Miasto mogło ją dodać później, więc samo to niczego nie dowodzi.', 'streetview:parkometr-rynek:zdjecie'),
    ev('qr-herb', 'observation', 'bledny', 'Na naklejce jest herb miasta', 'Herb może wydrukować każdy.', 'obraz:parkometr:herb'),
  ],
  explanation: 'To oszustwo: ktoś przykleił własny kod na prawdziwy. Strona zbiera numery kart i PIN-y. Miasto podaje listę aplikacji, w których można zapłacić, i tej na niej nie ma.',
  tip: 'Zanim zapłacisz przez kod QR, przeczytaj adres, który się pojawi, i dotknij kodu: naklejkę czuć pod palcem. PIN-u karty nie podaje się na żadnej stronie.',
  timeLimitSec: 360,
  virality: { shares: 210, perMinute: 25 },
}
