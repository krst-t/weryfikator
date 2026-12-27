import type { Case } from '../../game/types'
import { ev } from './evidence'

export const pracaZaLajki: Case = {
  id: 'praca-za-lajki',
  title: '400 zł dziennie za lajki',
  brief: 'Pan Adrian szuka pracy. Rekruterka znanej agencji zapłaciła mu już pierwsze 20 zł, a teraz ma wpłacić 600 zł, żeby odebrać 1100. Prosi o radę do 15:00. Rozmowa jest w Łączu z telefonem.',
  claim: 'Sprawdź, czy agencja BrightTask naprawdę oferuje panu Adrianowi tę pracę.',
  material: { kind: 'sms', thread: 'praca-czat', app: 'WhatsApp', sender: 'Klara · HR BrightTask', text: 'Teraz zadania premium. Najpierw zasil konto zadań kwotą 600 zł, a po wykonaniu wypłacisz 1100 zł. Oferta ważna do 15:00.' },
  difficulty: 2,
  tags: ['przyneta', 'praca'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('praca-ostrzezenie', 'google-search', 'trafny', 'Prawdziwa agencja ostrzega, że ktoś podszywa się pod jej rekruterów', 'Firma zaprzecza dokładnie takiej ofercie.', 'strona:brighttask.pl/kariera:ostrzezenie', 'google:brighttask.pl/kariera'),
    ev('praca-wplata', 'phone', 'trafny', 'Warunek w czacie: najpierw wpłata 600 zł, potem zarobek', 'Pracownik nie płaci pracodawcy; tak działa oszustwo „na zadania”.', 'whatsapp:klara-hr:wplata'),
    ev('praca-zdjecie', 'google-lens', 'trafny', 'Zdjęcie „Klary” pochodzi z banku zdjęć', 'Rekruterka nie istnieje: jej twarz można kupić za 39 zł.', 'lens:fotobank-studio.com/88214', 'tineye:fotobank-studio.com/88214'),
    ev('praca-numer', 'phone', 'slaby', 'Numer telefonu jest zagraniczny', 'Prawdziwe firmy też miewają zagraniczne numery.', 'whatsapp:klara-hr:numer'),
    ev('praca-krs', 'registry', 'bledny', 'BrightTask jest w KRS od 2011 roku', 'Firma istnieje, ale to nie ona pisze do pana Adriana.', 'krs:brighttask'),
    ev('praca-wyplata', 'phone', 'bledny', 'Pierwsza wypłata 20 zł naprawdę przyszła', 'To przynęta, która ma skłonić do dużo większej wpłaty.', 'whatsapp:klara-hr:pierwsza-wyplata'),
  ],
  explanation: 'To oszustwo „na zadania”. Mała wypłata na początku buduje zaufanie, a potem kwoty „zasilenia konta” rosną i pieniądze znikają. Agencja istnieje, ale oszust tylko używa jej nazwy.',
  tip: 'Jeśli za pracę musisz najpierw zapłacić, to nie jest praca. Zapytaj firmę przez jej oficjalną stronę, a zdjęcie rekrutera sprawdź w Google Lens.',
  timeLimitSec: 360,
  virality: { shares: 650, perMinute: 55 },
}
