import type { Case } from '../../game/types'
import { ev } from './evidence'

export const fakturaZaKrzesla: Case = {
  id: 'faktura-za-krzesla',
  title: 'Faktura za krzesła',
  brief: 'Sekretarka szkoły technicznej ma zapłacić 7380 zł stałemu dostawcy, ale w mailu jest nowy numer konta. Przysłała nam tę wiadomość i poprzednią fakturę od tej samej firmy. Obie masz w Poczcie.',
  claim: 'Sprawdź, czy mail o nowym numerze konta wysłała firma Domex Szkolny.',
  material: { kind: 'mail', mail: 'faktura-nowa', from: 'Domex Szkolny – księgowość', address: 'faktury@dornex-szkolny.pl', subject: 'Faktura 214/12/2026 – NOWY numer konta', preview: 'W załączeniu faktura za krzesła. Uprzejmie informujemy, że zmieniliśmy bank…' },
  difficulty: 3,
  tags: ['podmiana-konta', 'mail'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('faktura-nadawca', 'mail', 'trafny', 'Adres nadawcy to dornex-szkolny.pl, a poprzednie faktury przyszły z domex-szkolny.pl', 'Litery „rn” udają „m”: to inna domena, a nie firma, z którą szkoła współpracuje.', 'mail:faktura-nowa:nadawca'),
    ev('faktura-konto', 'registry', 'trafny', 'Nowego konta nie ma w wykazie podatników VAT przy tej firmie', 'Firma zgłosiła urzędowi tylko stare konto, więc nowe należy do kogoś innego.', 'vat:brak:nowe-konto', 'vat:domex-szkolny:konta'),
    ev('faktura-whois', 'whois', 'trafny', 'Domenę dornex-szkolny.pl zarejestrowano tydzień temu', 'Dostawca działa od lat; domena powstała tylko po to, żeby wysłać ten mail.', 'whois:dornex-szkolny.pl:created'),
    ev('faktura-ponaglenie', 'mail', 'slaby', 'Mail ponagla: „płatność dzisiaj”', 'Pośpiech jest podejrzany, ale prawdziwe firmy też ponaglają.', 'mail:faktura-nowa:ponaglenie'),
    ev('faktura-nip', 'mail', 'bledny', 'NIP i adres firmy na fakturze są poprawne', 'Te dane są publiczne i każdy może je przepisać.', 'mail:faktura-nowa:nip'),
    ev('faktura-kwota', 'mail', 'bledny', 'Kwota zgadza się z zamówieniem', 'Oszust mógł wcześniej czytać czyjąś pocztę i znać zamówienie.', 'mail:faktura-nowa:kwota'),
  ],
  explanation: 'To oszustwo „na zmianę konta”. Oszust założył domenę różniącą się jedną parą liter i przysłał fakturę z własnym numerem konta. Wszystko inne na fakturze jest prawdziwe, bo miało uśpić czujność.',
  tip: 'Zmianę numeru konta zawsze potwierdzaj telefonicznie, dzwoniąc na numer z wcześniejszych dokumentów. Konto firmy sprawdzisz w wykazie podatników VAT.',
  timeLimitSec: 420,
  virality: { shares: 90, perMinute: 8 },
}
