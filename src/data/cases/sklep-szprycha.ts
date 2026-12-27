import type { Case } from '../../game/types'
import { ev } from './evidence'

export const sklepSzprycha: Case = {
  id: 'sklep-szprycha',
  title: 'Brzydki sklep z częściami do rowerów',
  brief: 'Czytelnik znalazł tanią oponę, ale strona wygląda jak z 2008 roku, jest pełna błędów i ma ocenę 3,6. Pyta, czy to nie przekręt. Nie oceniamy, czy sklep jest ładny.',
  claim: 'Sprawdź, czy Szprycha to prawdziwy sklep, który wysyła zamówiony towar.',
  material: { kind: 'article', site: 'szprycha-rowery.pl', url: 'szprycha-rowery.pl', headline: '!!! WITAMY NA STRONIE SKLEPU SZPRYCHA !!!', lead: 'Czesci do rowerow, opony, dentki, łancuchy. Zapraszamy do zakópów.' },
  difficulty: 2,
  tags: ['brzydki-ale-uczciwy', 'sklep'],
  correctVerdict: 'prawda',
  evidence: [
    ev('szprycha-ceidg', 'registry', 'trafny', 'CEIDG: firma działa od 2009 roku pod tym samym adresem i NIP-em', 'Dane ze strony zgadzają się z rejestrem, a za firmą stoi konkretna osoba.', 'ceidg:szprycha'),
    ev('szprycha-wayback', 'wayback-machine', 'trafny', 'Wayback Machine ma kopie sklepu od 2011 roku', 'Oszukańczy sklep nie działa pod jednym adresem przez 15 lat.', 'wayback:szprycha-rowery.pl:kopie'),
    ev('szprycha-odpowiedzi', 'registry', 'trafny', 'Sklep odpowiada na skargi, wymienia towar i oddaje pieniądze', 'Opinie są rozłożone na lata, a problemy kończą się rozwiązaniem.', 'trustpilot:szprycha:odpowiedzi'),
    ev('szprycha-szyld', 'google-maps', 'slaby', 'Street View pokazuje szyld sklepu pod tym adresem', 'Potwierdza lokal, ale nie to, że sklep wysyła paczki.', 'streetview:szprycha:szyld'),
    ev('szprycha-marzec', 'registry', 'bledny', 'Opinia na 1 gwiazdkę: trzy tygodnie czekania', 'Dotyczy marca, gdy sklep się przeprowadzał i o tym informował; towar dotarł.', 'trustpilot:szprycha:marzec'),
    ev('szprycha-wyglad', 'google-search', 'bledny', 'Strona wygląda staro i ma błędy', 'Wygląd nie mówi nic o uczciwości: oszuści często mają piękne strony.', 'strona:szprycha-rowery.pl:wyglad'),
  ],
  explanation: 'To prawda: Szprycha to działający od 2009 roku sklep pana Henryka. Strona jest brzydka, ale firma ma wpis w CEIDG, 15 lat historii w archiwum i odpowiada na każdą skargę.',
  tip: 'Nie oceniaj sklepu po wyglądzie. Sprawdź, od kiedy istnieje, kto za nim stoi i co robi, gdy coś pójdzie źle.',
  timeLimitSec: 360,
  virality: { shares: 60, perMinute: 5 },
}
