import type { Case } from '../../game/types'
import { ev } from './evidence'

export const wylaczenie3g: Case = {
  id: 'wylaczenie-3g',
  title: 'Stary telefon przestanie działać',
  brief: 'Wnuczka pana Stefana uważa, że operator naciąga dziadka na nowy aparat, i chce, żebyśmy to opisali. SMS masz w Łączu z telefonem. Sprawdź, czy ktoś tu kogoś straszy.',
  claim: 'Sprawdź, czy Nova Mobile naprawdę wyłącza w styczniu sieć 3G w Kamieńcu.',
  material: { kind: 'sms', thread: '3g-sms', app: 'SMS', sender: 'Nova Mobile', text: 'W styczniu 2027 wylaczamy w Twojej okolicy siec 3G. Sprawdz, czy Twoj telefon obsluguje 4G (VoLTE).' },
  difficulty: 2,
  tags: ['nadmierna-podejrzliwosc', 'sms'],
  correctVerdict: 'prawda',
  evidence: [
    ev('3g-harmonogram', 'google-search', 'trafny', 'Harmonogram operatora: Kamieniec Nadrzeczny, 19.01.2027', 'Operator podaje na swojej stronie datę dla tej miejscowości.', 'strona:novamobile.pl/3g:kamieniec', 'google:novamobile.pl/3g'),
    ev('3g-portal', 'google-search', 'trafny', 'Portal branżowy cytuje rzeczniczkę operatora', 'Drugie, niezależne źródło potwierdza plan i zapowiedź SMS-ów.', 'strona:telekom-dzis.pl/nova-mobile-wylacza-3g:rzeczniczka', 'google:telekom-dzis.pl/nova-mobile-wylacza-3g'),
    ev('3g-bez-linku', 'phone', 'trafny', 'SMS nie ma linku ani prośby o dane czy pieniądze', 'Oszust czegoś by chciał, a ta wiadomość tylko informuje i odsyła do salonu.', 'sms:novamobile:bez-linku'),
    ev('3g-nazwa', 'phone', 'slaby', 'SMS przyszedł z nazwy operatora', 'Nazwę nadawcy można podrobić, więc samo to nie wystarczy.', 'sms:novamobile:nazwa'),
    ev('3g-raty', 'google-search', 'bledny', 'Operator sprzedaje telefony na raty', 'Ma w tym interes, ale to nie czyni informacji fałszywą.', 'strona:novamobile.pl/telefony:raty'),
    ev('3g-telmax', 'google-search', 'bledny', 'Artykuł z 2023 roku: „3G już nie działa”', 'Dotyczy innego operatora; każda sieć wyłącza 3G w swoim terminie.', 'strona:telekom-dzis.pl/telmax-koniec-3g:lead'),
  ],
  explanation: 'To prawda. Operator ma harmonogram z datą dla Kamieńca, a rzeczniczka zapowiadała takie SMS-y. Wiadomość niczego nie żąda. Pan Stefan powinien sprawdzić, czy jego telefon obsługuje 4G.',
  tip: 'Nie każdy SMS od firmy to oszustwo. Zadaj sobie pytanie, czego wiadomość od Ciebie chce, a potem sprawdź ją na stronie firmy.',
  timeLimitSec: 360,
  virality: { shares: 380, perMinute: 30 },
}
