import type { Case } from '../../game/types'
import { ev } from './evidence'

export const twojeDaneWyciekly: Case = {
  id: 'twoje-dane-wyciekly',
  title: '„Twoje dane wyciekły”',
  brief: 'Pan Marek jest pewien, że to phishing, i chce, żebyśmy ostrzegli innych. Mail znalazł w spamie. Zanim napiszemy, że to oszustwo, sprawdź go porządnie.',
  claim: 'Sprawdź, czy mail o wycieku danych naprawdę wysłała Księgarnia Zakładka.',
  material: { kind: 'mail', mail: 'wyciek-mail', from: 'Księgarnia Zakładka', address: 'powiadomienia@ksiegarnia-zakladka.pl', subject: 'Wyciek danych: zmień hasło w naszym sklepie', preview: '14 grudnia ktoś uzyskał dostęp do bazy naszych klientów: imion, adresów e-mail i zaszyfrowanych haseł…' },
  difficulty: 2,
  tags: ['prawdziwe-ostrzezenie', 'mail'],
  correctVerdict: 'prawda',
  evidence: [
    ev('wyciek-strona', 'google-search', 'trafny', 'Ten sam komunikat jest na stronie księgarni', 'Firma potwierdza wyciek tam, gdzie oszust nie może niczego wpisać.', 'strona:ksiegarnia-zakladka.pl/komunikat:tresc', 'google:ksiegarnia-zakladka.pl/komunikat-bezpieczenstwo'),
    ev('wyciek-naglowki', 'mail', 'trafny', 'Nagłówki: SPF i DKIM „pass”, nadawcą jest domena księgarni', 'Serwer miał prawo wysłać tę wiadomość, więc adres nie jest podrobiony.', 'mail:wyciek:naglowki'),
    ev('wyciek-bez-linku', 'mail', 'trafny', 'Mail nie zawiera linku, prosi o samodzielne wejście na stronę', 'Oszust potrzebuje kliknięcia w swój link, a tu nie ma w co kliknąć.', 'mail:wyciek:bez-linku'),
    ev('wyciek-hibp', 'registry', 'slaby', 'Adres pana Marka jest w bazie wycieków', 'To inny wyciek, z 2023 roku, więc niczego tu nie potwierdza.', 'hibp:marek.zalewski'),
    ev('wyciek-spam', 'mail', 'bledny', 'Mail trafił do spamu', 'Filtr się myli, a słowo „hasło” w temacie często wystarcza.', 'mail:wyciek:spam'),
    ev('wyciek-forum', 'google-search', 'bledny', 'Forum: „każdy mail o haśle to oszustwo”', 'To zła reguła: firmy mają obowiązek ostrzegać klientów o poważnych wyciekach.', 'forum:forum-komputerowe.pl:kazdy-mail'),
  ],
  explanation: 'To prawda: księgarnia naprawdę miała wyciek i ostrzega klientów. Mail wysłał jej serwer, nie ma w nim linku do logowania, a ten sam komunikat wisi na stronie sklepu. Kto go skasuje, zostanie ze starym hasłem.',
  tip: 'Ostrzeżenie o wycieku sprawdź na stronie firmy, na którą wejdziesz samodzielnie. Dobre ostrzeżenie nie wymaga klikania w link.',
  timeLimitSec: 360,
  virality: { shares: 480, perMinute: 40 },
}
