import type { Case } from '../../game/types'

export const bonEnergetyczny: Case = {
  id: 'bon-energetyczny',
  title: 'Bon energetyczny 1500 zł',
  brief:
    'Czytelnicy pytają, czy ten bon to prawda. Link krąży po grupach osiedlowych. Coś mi tu nie pasuje, ale potrzebuję dowodów, a nie przeczucia.',
  claim: 'Sprawdź, czy miasto naprawdę wypłaca bon energetyczny 1500 zł.',
  material: {
    kind: 'article',
    site: 'Kamieniec Info 24',
    url: 'kamieniec-info24.pl/bon-energetyczny',
    headline: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego. Wnioski tylko do piątku!',
    lead: 'Wystarczy wypełnić krótki formularz i podać numer karty, na którą trafi przelew. Liczba miejsc jest ograniczona, decyduje kolejność zgłoszeń.',
  },
  difficulty: 2,
  tags: ['domena', 'oszustwo'],
  correctVerdict: 'oszustwo',
  evidence: [
    { id: 'bon-whois', tool: 'whois', label: 'Domenę zarejestrowano 5 dni temu, dane właściciela są ukryte', grade: 'trafny', reason: 'Świeża domena z ukrytym właścicielem to typowy znak oszustwa.' },
    { id: 'bon-wayback', tool: 'wayback-machine', label: 'Brak wcześniejszych kopii strony w archiwum', grade: 'trafny', reason: 'Strona powstała tuż przed akcją, nie jest starym portalem.' },
    { id: 'bon-urzad', tool: 'google-search', label: 'Komunikat urzędu miasta: miasto nie prowadzi programu bonów', grade: 'trafny', reason: 'Urząd sam pisze, że nie wypłaca takich bonów.' },
    { id: 'bon-komentarze', tool: 'google-search', label: 'Komentarz pod artykułem: „dostałam przelew, polecam!”', grade: 'bledny', reason: 'Komentarze pod artykułem może napisać każdy, także oszust.' },
  ],
  explanation:
    'To fałszywy portal założony kilka dni temu, żeby wyłudzać dane kart płatniczych. Urząd miasta nie prowadzi takiego programu, a zachwycone komentarze piszą konta podstawione przez oszustów.',
  tip: 'Gdy strona obiecuje pieniądze i prosi o dane karty, sprawdź w WHOIS wiek domeny i poszukaj komunikatu na oficjalnej stronie instytucji.',
  timeLimitSec: 360,
  virality: { shares: 3100, perMinute: 250 },
}
