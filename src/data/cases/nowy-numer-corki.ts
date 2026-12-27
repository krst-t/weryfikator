import type { Case } from '../../game/types'
import { ev } from './evidence'

export const nowyNumerCorki: Case = {
  id: 'nowy-numer-corki',
  title: '„Mamo, to mój nowy numer”',
  brief: 'Pani Teresa dostała wiadomość od córki z nowego numeru, ze zdjęciem i prośbą o kod BLIK na 900 zł. Udostępniła nam rozmowy ze swojego telefonu. Ma mało czasu, bo „córka” nalega.',
  claim: 'Sprawdź, czy z nowego numeru pisze córka pani Teresy.',
  material: { kind: 'sms', thread: 'blik-obcy', app: 'WhatsApp', sender: '+48 100 000 173', text: 'Hej mamo, tu Kinga. Telefon wpadł mi do wody, to mój nowy numer 😩 (…) Wyślesz mi kod BLIK?' },
  difficulty: 1,
  tags: ['podszywanie-pod-bliskich', 'sms'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('blik-corka', 'phone', 'trafny', 'Prawdziwa córka odpisała ze starego numeru: „nic nie pisałam”', 'Osoba, za którą ktoś się podaje, ma swój telefon i zaprzecza.', 'sms:kinga:nic-nie-pisalam'),
    ev('blik-opinie', 'registry', 'trafny', 'Numer ma 37 zgłoszeń: podaje się za dziecko i prosi o BLIK', 'Ten sam numer pisze to samo do dziesiątek obcych osób.', 'numery:100000173:zgloszenia'),
    ev('blik-policja', 'google-search', 'trafny', 'Policja ostrzega przed identyczną treścią wiadomości', 'Zalany telefon, nowy numer i BLIK to znany scenariusz oszustwa.', 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/nowy-numer-blik:tresc', 'google:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/nowy-numer-blik'),
    ev('blik-dwa-dni', 'phone', 'slaby', 'Konto z nowego numeru działa od 2 dni', 'Pasuje do oszustwa, ale prawdziwy nowy numer też byłby świeży.', 'whatsapp:100000173:od-dwoch-dni'),
    ev('blik-imie', 'phone', 'bledny', 'Nadawca zna imię córki', 'Imię i mama są podane na publicznym profilu córki.', 'whatsapp:100000173:imie'),
    ev('blik-zdjecie', 'phone', 'bledny', 'Zdjęcie w czacie naprawdę przedstawia córkę', 'Google Lens znajduje je na jej Facebooku, więc każdy mógł je pobrać.', 'whatsapp:100000173:zdjecie'),
  ],
  explanation: 'To oszustwo. Imię i zdjęcie oszust wziął z publicznego profilu. Wystarczyła jedna wiadomość na stary numer, żeby się dowiedzieć, że córka ma telefon i niczego nie wysyłała.',
  tip: 'Gdy bliski prosi o pieniądze z nowego numeru, zadzwoń pod stary. Kodu BLIK nie wysyłaj, dopóki nie usłyszysz głosu tej osoby.',
  timeLimitSec: 300,
  virality: { shares: 2100, perMinute: 160 },
}
