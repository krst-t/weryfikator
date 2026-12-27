import type { Case } from '../../game/types'
import { ev } from './evidence'

export const glikostopKrople: Case = {
  id: 'glikostop-krople',
  title: 'Krople, które „leczą cukrzycę w 14 dni”',
  brief: 'Czytelniczka pisze, że jej tata chce odstawić leki na cukrzycę, bo znalazł krople GlikoStop. Poleca je lekarz, a produkt jest „w rejestrze”. To pilne, bo chodzi o czyjeś zdrowie.',
  claim: 'Sprawdź, czy GlikoStop to lek, który leczy cukrzycę.',
  material: {
    kind: 'article',
    site: 'GlikoStop',
    url: 'glikostop-krople.pl',
    headline: 'Cukrzyca zniknie w 14 dni!',
    lead: 'Naturalne krople polecane przez dr. Edwarda Wolskiego. Zarejestrowane w GIS. Zostało 7 sztuk!',
    image: { file: 'glikostop_reklama.jpg', art: 'glikostop', alt: 'Reklama kropli GlikoStop: „Poleca dr Edward Wolski, zarejestrowany w GIS”', meta: { width: 1200, height: 750, bytes: 151_000 } },
  },
  difficulty: 2,
  tags: ['cudowny-lek', 'zdrowie'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('gliko-rejestr', 'registry', 'trafny', 'GlikoStopu nie ma w rejestrze leków', 'To suplement, czyli żywność: nikt nie sprawdzał, czy cokolwiek leczy.', 'leki:brak:glikostop'),
    ev('gliko-lekarz', 'registry', 'trafny', 'W rejestrze lekarzy nie ma Edwarda Wolskiego', 'Każdy lekarz w Polsce ma tam wpis, więc „doktor” jest zmyślony.', 'lekarze:brak:wolski'),
    ev('gliko-zdjecie', 'google-lens', 'trafny', 'Zdjęcie „doktora” pochodzi z banku zdjęć', 'To model ze zdjęcia, które może kupić każdy.', 'lens:fotobank-studio.com/40177', 'tineye:fotobank-studio.com/40177'),
    ev('gliko-licznik', 'google-search', 'slaby', 'Strona straszy licznikiem „zostało 7 sztuk”', 'To nacisk na szybki zakup, ale używają go też prawdziwe sklepy.', 'strona:glikostop-krople.pl:licznik'),
    ev('gliko-gis', 'registry', 'bledny', 'Produkt naprawdę jest w rejestrze GIS', 'To tylko zgłoszenie producenta, a nie potwierdzenie, że działa.', 'gis:glikostop'),
    ev('gliko-cynamon', 'registry', 'bledny', 'Badanie: cynamon obniża poziom cukru', 'Dotyczy innej substancji i 20 osób, a w GlikoStopie cynamonu nie ma.', 'scholar:cynamon'),
  ],
  explanation: 'To oszustwo, i to groźne. GlikoStop jest suplementem, nie lekiem. Lekarza nie ma w rejestrze, a jego zdjęcie pochodzi z banku zdjęć. Kto przez taką reklamę odstawi leki, ryzykuje życie.',
  tip: 'Lek szukaj w rejestrze produktów leczniczych, lekarza w rejestrze lekarzy. „Zarejestrowany w GIS” znaczy tylko, że producent wysłał zgłoszenie.',
  timeLimitSec: 360,
  virality: { shares: 2700, perMinute: 210 },
}
