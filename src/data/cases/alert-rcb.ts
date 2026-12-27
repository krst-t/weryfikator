import type { Case } from '../../game/types'
import { ev } from './evidence'

export const alertRcb: Case = {
  id: 'alert-rcb',
  title: 'Alert RCB przy bezchmurnym niebie',
  brief: 'Za oknem słońce, a na telefonach alert o wichurze. Ludzie piszą, że to fejk, i radzą go ignorować. Ten sam SMS przyszedł na telefon redakcji, zajrzyj do Łącza z telefonem.',
  claim: 'Sprawdź, czy alert o silnym wietrze naprawdę wysłało RCB.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Rafał',
    handle: '@rafal_kmn',
    posted: '1 godz.',
    url: 'x.com/rafal_kmn/status/1868511022447310',
    text: 'Dostałem Alert RCB o wichurze, a za oknem to 👇 Fejk jak nic, znowu nas straszą',
    image: { file: 'niebo_kamieniec.jpg', art: 'niebo', alt: 'Słońce i bezchmurne niebo nad blokami, 17.12.2026, 11:58', meta: { width: 1200, height: 750, bytes: 96_200 } },
    reactions: 920,
    comments: 143,
  },
  difficulty: 1,
  tags: ['oficjalny-alert', 'pogoda'],
  correctVerdict: 'prawda',
  evidence: [
    ev('alert-rcb', 'google-search', 'trafny', 'Ten sam alert jest na stronie RCB', 'Nadawca potwierdza treść, datę i powiaty, do których wysłał SMS.', 'strona:gov.pl/web/rcb/uwaga-silny-wiatr:tresc', 'google:gov.pl/web/rcb/uwaga-silny-wiatr'),
    ev('alert-imgw', 'google-search', 'trafny', 'IMGW: silny wiatr w powiecie kamienieckim od 18:00', 'Ostrzeżenie dotyczy wieczoru, więc słońce w południe mu nie przeczy.', 'strona:meteo.imgw.pl/ostrzezenia:kamieniecki'),
    ev('alert-bez-linku', 'phone', 'trafny', 'SMS nie zawiera linku ani prośby o dane', 'Prawdziwe alerty tylko ostrzegają; fałszywe mają link.', 'sms:alert-rcb:tresc'),
    ev('alert-portal', 'google-search', 'slaby', 'Kamieniec24 pisze o alercie', 'Portal powtarza za RCB, więc to nie jest drugie, niezależne źródło.', 'strona:kamieniec24.pl/2026/12/17/silny-wiatr:lead'),
    ev('alert-niebo', 'observation', 'bledny', 'Zdjęcie słonecznego nieba nad miastem', 'Zrobiono je w południe, a ostrzeżenie zaczyna się o 18:00.', 'strona:x.com/rafal_kmn:niebo'),
    ev('alert-2024', 'google-search', 'bledny', 'Artykuł o fałszywych alertach RCB z 2024 roku', 'Opisuje inne wiadomości, takie z linkiem.', 'strona:sprawdzfakty.info/falszywe-alerty-rcb:lead'),
  ],
  explanation: 'To prawda. Alert wysłało RCB, a IMGW ostrzega przed wichurą od 18:00. Słońce w południe niczego nie zmienia, bo ostrzeżenie dotyczy wieczoru i nocy.',
  tip: 'Sprawdź, od której godziny obowiązuje ostrzeżenie. Prawdziwy Alert RCB nie ma linków, a jego treść znajdziesz na stronie RCB.',
  timeLimitSec: 300,
  virality: { shares: 1900, perMinute: 170 },
}
