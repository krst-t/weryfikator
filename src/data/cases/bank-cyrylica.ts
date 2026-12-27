import type { Case } from '../../game/types'
import { ev } from './evidence'

export const bankCyrylica: Case = {
  id: 'bank-cyrylica',
  title: 'Mail z banku Copa',
  brief: 'Pan Jan ma konto w banku Copa i dostał mail z prośbą o potwierdzenie danych. Przysłał go nam, bo adres wygląda dobrze, a coś go niepokoi. Obejrzyj wiadomość w Poczcie i zobacz, dokąd prowadzi link.',
  claim: 'Sprawdź, czy ten mail wysłał bank Copa.',
  material: { kind: 'mail', mail: 'bank-mail', from: 'Bank Copa', address: 'bezpieczenstwo@copa.pl', subject: 'Potwierdź dane logowania w ciągu 24 godzin', preview: 'Szanowny Kliencie, w ramach nowych zasad bezpieczeństwa prosimy o potwierdzenie danych logowania…' },
  difficulty: 3,
  tags: ['falszywy-adres', 'mail'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('bank-adres', 'observation', 'trafny', 'Pasek adresu pokazuje xn--80a1agc.com zamiast nazwy banku', 'Litery w linku pochodzą z cyrylicy, więc to zupełnie inna domena, a przeglądarka to ujawnia.', 'edge:adres:xn--80a1agc.com'),
    ev('bank-whois', 'whois', 'trafny', 'Domenę z linku zarejestrowano 3 dni temu', 'Bank działa od 2001 roku pod adresem copa.pl i nie loguje klientów na nowej stronie.', 'whois:xn--80a1agc.com:created'),
    ev('bank-spf', 'mail', 'trafny', 'Nagłówki: SPF „fail”, wiadomość wysłał obcy serwer', 'Nadawca wpisał adres banku, ale serwer nie miał prawa wysyłać poczty z tej domeny.', 'mail:bank-copa:spf'),
    ev('bank-kliencie', 'mail', 'slaby', 'Mail zaczyna się od „Szanowny Kliencie”, bez nazwiska', 'Prawdziwe banki też czasem tak piszą, więc to tylko poszlaka.', 'mail:bank-copa:szanowny-kliencie'),
    ev('bank-klodka', 'observation', 'bledny', 'Strona ma kłódkę i ważny certyfikat', 'Kłódka oznacza szyfrowane połączenie, a nie uczciwego właściciela.', 'edge:klodka:xn--80a1agc.com'),
    ev('bank-vt', 'registry', 'bledny', 'VirusTotal: 0 wykryć', 'Strona jest nowa i nikt jej jeszcze nie zgłosił.', 'virustotal:xn--80a1agc.com'),
    ev('bank-prawdziwa-domena', 'whois', 'bledny', 'WHOIS domeny copa.pl jest w porządku', 'To prawdziwa domena banku, a link prowadzi do innej.', 'whois:copa.pl:created'),
  ],
  explanation: 'To oszustwo. Link wygląda jak copa.com, ale wszystkie cztery litery są z cyrylicy. Człowiek nie widzi różnicy, przeglądarka tak: w pasku adresu pokazuje xn--80a1agc.com. Adres nadawcy też jest podrobiony, co widać w nagłówkach.',
  tip: 'Do banku wchodź, wpisując adres samodzielnie. Jeśli po kliknięciu linku w pasku widzisz „xn--”, nazwa udaje inną. Kłódka i „0 wykryć” niczego nie gwarantują.',
  timeLimitSec: 420,
  virality: { shares: 700, perMinute: 60 },
}
