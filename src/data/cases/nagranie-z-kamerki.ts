import type { Case } from '../../game/types'
import { ev } from './evidence'

export const nagranieZKamerki: Case = {
  id: 'nagranie-z-kamerki',
  title: '„Mam nagranie z Twojej kamerki”',
  brief: 'Pan Paweł jest przerażony. Mail z szantażem przyszedł z jego własnego adresu, a w środku jest jego hasło. Chce zapłacić. Obejrzyj wiadomość razem z nagłówkami.',
  claim: 'Sprawdź, czy ktoś naprawdę włamał się do komputera pana Pawła i go nagrał.',
  material: { kind: 'mail', mail: 'kamerka-mail', from: 'pawel.gorski', address: 'pawel.gorski@szybkapoczta.pl', subject: 'Mam nagranie z Twojej kamerki', preview: 'Jak widzisz, piszę z Twojego własnego konta. Włamałem się do Twojego komputera…' },
  difficulty: 2,
  tags: ['szantaz', 'mail'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('kamerka-serwer', 'mail', 'trafny', 'Nagłówki: wiadomość wysłał obcy serwer, adres nadawcy jest podrobiony', 'Mail nie wyszedł z konta pana Pawła, więc włamania na pocztę nie było.', 'mail:kamerka:serwer'),
    ev('kamerka-tresc', 'google-search', 'trafny', 'Ta sama treść krąży w sieci od 2019 roku, słowo w słowo', 'Szantażysta wysyła jeden tekst tysiącom osób i nie ma żadnych nagrań.', 'forum:mam-nagranie-z-kamerki:2019', 'google:forum-komputerowe.pl/watek/mam-nagranie-z-kamerki'),
    ev('kamerka-hibp', 'registry', 'trafny', 'Hasło pochodzi z wycieku forum wędkarskiego z 2019 roku', 'Oszust zna hasło ze starej bazy, a nie z komputera.', 'hibp:pawel.gorski'),
    ev('kamerka-szczegoly', 'mail', 'slaby', 'Mail nie podaje żadnego szczegółu z rzekomego nagrania', 'To znaczące, ale szantażysta mógłby po prostu nie chcieć go zdradzić.', 'mail:kamerka:bez-szczegolow'),
    ev('kamerka-haslo', 'mail', 'bledny', 'Hasło w mailu jest prawdziwe', 'Wyciekło z innego serwisu, więc nie dowodzi włamania do komputera.', 'mail:kamerka:haslo'),
    ev('kamerka-btc', 'google-search', 'bledny', 'Portfel bitcoin istnieje i ma wpłaty', 'To dowodzi tylko, że ktoś może przyjąć pieniądze.', 'btc:portfel'),
  ],
  explanation: 'To oszustwo rozsyłane hurtowo. Adres nadawcy jest podrobiony, hasło pochodzi ze starego wycieku, a treść krąży od lat. Żadnego nagrania nie ma.',
  tip: 'Nie płać i nie odpisuj. Sprawdź w Have I Been Pwned, skąd wyciekło hasło, i zmień je wszędzie, gdzie go używasz.',
  timeLimitSec: 360,
  virality: { shares: 320, perMinute: 30 },
}
