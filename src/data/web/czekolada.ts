import type { WebContent } from './types'

/** Sprawa „Naukowcy: czekolada odchudza”: małe badanie opłacone przez producenta słodyczy. */
const ARTYKUL = 'zdrowe-nowinki.pl/czekolada-odchudza'

export const czekolada: WebContent = {
  sites: [{ host: 'zdrowe-nowinki.pl', name: 'Zdrowe Nowinki', tagline: 'Najnowsze odkrycia', color: '#6d4c41', font: 'sans' }],
  results: [
    { url: ARTYKUL, title: 'Przełomowe badanie! Jedz tabliczkę czekolady dziennie i chudnij', date: '1 dzień temu', snippet: 'Naukowcy nie mają wątpliwości: czekolada odchudza.', keywords: ['czekolad', 'odchudz', 'chudn', 'badani', 'naukowc', 'tabliczk'] },
    { url: 'swiat-w-skrocie.pl/czekolada', title: 'Czekolada odchudza! Podało to już 10 portali', date: '1 dzień temu', snippet: 'Przełomowe badanie: „Naukowcy nie mają wątpliwości: czekolada odchudza”. Piszą o tym wszyscy.', keywords: ['czekolad', 'odchudz', 'portal', 'badani', 'naukowc'], anchor: 'google:swiat-w-skrocie.pl/czekolada' },
  ],
  pages: [
    {
      url: ARTYKUL,
      title: 'Czekolada odchudza – Zdrowe Nowinki',
      blocks: [
        { t: 'h1', text: 'Przełomowe badanie! Jedz tabliczkę dziennie i chudnij' },
        { t: 'lead', text: 'Naukowcy nie mają wątpliwości: czekolada odchudza. Uczestnicy badania stracili średnio 1,5 kg.' },
        { t: 'p', text: 'Badaniem kierował prof. Ludwik Marzec, autor ponad 40 publikacji.', anchor: 'strona:zdrowe-nowinki.pl/czekolada:profesor' },
      ],
    },
    { url: 'swiat-w-skrocie.pl/czekolada', title: 'Czekolada odchudza! – Świat w skrócie', blocks: [{ t: 'h1', text: 'Czekolada odchudza! Podało to już 10 portali' }, { t: 'p', text: 'Wszystkie teksty zaczynają się tak samo: „Naukowcy nie mają wątpliwości: czekolada odchudza”.', anchor: 'strona:swiat-w-skrocie.pl/czekolada:portale' }] },
  ],
  records: [
    {
      registry: 'scholar',
      keys: ['czekolad', 'odchudz', 'marzec', 'ludwik', 'mas', 'cial', 'wag', 'badani', 'gorzk', 'prof'],
      title: 'Gorzka czekolada a masa ciała: badanie wstępne',
      sub: 'L. Marzec i in., 2026 · Open Journal of Food Ideas',
      blocks: [
        { t: 'p', text: 'Uczestnicy: 15 osób. Czas trwania: 3 tygodnie. Bez grupy kontrolnej.', anchor: 'scholar:czekolada:15-osob' },
        { t: 'p', text: 'Wszyscy uczestnicy byli jednocześnie na diecie 1500 kcal dziennie.', anchor: 'scholar:czekolada:dieta' },
        { t: 'p', text: 'Finansowanie: SłodkaFabryka S.A., producent czekolady „Mleczka”.', anchor: 'scholar:czekolada:finansowanie' },
        { t: 'note', text: 'Czasopismo publikuje artykuły za opłatą autorów (1200 euro).', anchor: 'scholar:czekolada:oplata' },
      ],
    },
  ],
}
