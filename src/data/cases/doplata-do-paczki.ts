import type { Case } from '../../game/types'
import { ev } from './evidence'

export const doplataDoPaczki: Case = {
  id: 'doplata-do-paczki',
  title: 'Dopłata 1,87 zł do paczki',
  brief: 'Pani Ewa dostała SMS o niedopłacie. Przyszedł w tej samej rozmowie, w której kurier wysyłał jej kody odbioru, więc prawie zapłaciła. Zajrzyj do jej wiadomości.',
  claim: 'Sprawdź, czy firma PaczkaPunkt naprawdę wysłała prośbę o dopłatę 1,87 zł.',
  material: { kind: 'sms', thread: 'paczka-sms', app: 'SMS', sender: 'PaczkaPunkt', text: 'Twoja paczka zostala wstrzymana z powodu niedoplaty. Doplac 1,87 zl, inaczej wroci do nadawcy: paczkapunkt-doplata.top/p/8812' },
  difficulty: 1,
  tags: ['falszywy-nadawca', 'sms'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('paczka-whois', 'whois', 'trafny', 'Domenę z SMS-a zarejestrowano wczoraj, 16.12.2026', 'Prawdziwa firma kurierska nie zakłada nowej strony dzień przed wysłaniem SMS-a.', 'whois:paczkapunkt-doplata.top:created'),
    ev('paczka-firma', 'google-search', 'trafny', 'PaczkaPunkt: nigdy nie wysyłamy linków do dopłat', 'Firma, pod którą podszywa się nadawca, sama mówi, że tak nie robi.', 'strona:paczkapunkt.pl/bezpieczenstwo:bez-linkow', 'google:paczkapunkt.pl/bezpieczenstwo'),
    ev('paczka-cert', 'registry', 'trafny', 'Domena jest na liście ostrzeżeń CERT Polska', 'Zespół, który bada takie strony, potwierdził, że wyłudza dane kart.', 'cert:paczkapunkt-doplata.top'),
    ev('paczka-vt', 'registry', 'slaby', 'VirusTotal: 1 ostrzeżenie na 94 skanery', 'Jeden głos to za mało: skanery mylą się w obie strony.', 'virustotal:paczkapunkt-doplata.top'),
    ev('paczka-watek', 'phone', 'bledny', 'SMS jest w tej samej rozmowie co prawdziwe wiadomości kuriera', 'Nazwę nadawcy da się podrobić, a telefon sam skleja wiadomości o tej samej nazwie.', 'sms:paczkapunkt:wczesniejsza-wiadomosc'),
    ev('paczka-czeka', 'phone', 'bledny', 'Pani Ewa naprawdę czeka na paczkę', 'W grudniu na paczkę czeka prawie każdy i oszuści na to liczą.', 'sms:paczkapunkt:czeka-na-paczke'),
  ],
  explanation: 'To oszustwo na dopłatę. Kwota jest mała, żeby nikt się nie zastanawiał, a prawdziwym celem są dane karty. Telefon skleił fałszywy SMS z prawdziwymi, bo nadawca podał tę samą nazwę.',
  tip: 'Nazwa nadawcy SMS-a niczego nie gwarantuje. Patrz na adres w linku i sprawdź go w WHOIS albo na liście CERT. Podejrzany SMS prześlij na 8080.',
  timeLimitSec: 300,
  virality: { shares: 1400, perMinute: 120 },
}
