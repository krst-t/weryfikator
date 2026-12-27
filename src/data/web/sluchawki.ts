import type { WebContent } from './types'

/** Sprawa „Słuchawki przecenione o 70%”: prawdziwy sklep, ale cena „przed obniżką” jest zmyślona. */
const PRODUKT = 'www.audiomix.pl/sluchawki-bassline-pro'
const POST = 'www.facebook.com/lowcy.okazji.pl/posts/6120'

export const sluchawki: WebContent = {
  sites: [
    { host: 'www.audiomix.pl', name: 'AudioMix', tagline: 'Sprzęt grający', color: '#d32f2f', font: 'sans' },
    { host: 'testy-audio.pl', name: 'Testy Audio', tagline: 'Recenzje sprzętu', color: '#37474f', font: 'serif' },
  ],
  results: [
    { url: PRODUKT, title: 'Słuchawki BassLine Pro: 269 zł (−70%) – AudioMix', snippet: 'Tylko dziś! Cena regularna 899 zł.', keywords: ['sluchawk', 'bassline', 'pro', 'audiomix', 'promocj', 'przecen', '899', '269'] },
    { url: 'testy-audio.pl/bassline-pro', title: 'BassLine Pro: recenzja. Świetny dźwięk za rozsądne pieniądze', date: '4 lip 2026', snippet: 'Ocena redakcji 8/10. Kosztują około 270 zł.', keywords: ['sluchawk', 'bassline', 'pro', 'recenzj', 'test', 'opini'] },
  ],
  pages: [
    { url: POST, title: 'Łowcy Okazji – Facebook', blocks: [{ t: 'author', name: 'Łowcy Okazji', text: '3 godz. · Publiczny' }, { t: 'p', text: '🔥 HIT! Słuchawki BassLine Pro z 899 zł na 269 zł, −70%, TYLKO DZIŚ! Link: www.audiomix.pl/sluchawki-bassline-pro' }, { t: 'img', art: 'sluchawki', file: 'bassline_promocja.jpg' }] },
    {
      url: PRODUKT,
      title: 'Słuchawki BassLine Pro – AudioMix',
      blocks: [
        { t: 'h1', text: 'Słuchawki BassLine Pro' },
        { t: 'img', art: 'sluchawki', file: 'bassline.jpg' },
        { t: 'h2', text: '269 zł zamiast 899 zł. Tylko dziś!' },
        { t: 'meta', text: 'Najniższa cena z 30 dni przed obniżką: 259 zł', anchor: 'strona:audiomix.pl/bassline:30-dni' },
        { t: 'p', text: 'Bezprzewodowe, z redukcją szumów, 30 godzin pracy na baterii.' },
      ],
    },
    { url: 'testy-audio.pl/bassline-pro', title: 'BassLine Pro – Testy Audio', blocks: [{ t: 'meta', text: 'Recenzja · 4 lipca 2026' }, { t: 'h1', text: 'BassLine Pro: świetny dźwięk za rozsądne pieniądze' }, { t: 'p', text: 'Ocena redakcji: 8/10. Czysty bas i wygodne poduszki.', anchor: 'strona:testy-audio.pl/bassline-pro:ocena' }] },
  ],
  archive: [
    { url: PRODUKT, snapshots: [{ at: '2026-12-10 07:44', title: 'BassLine Pro – AudioMix', blocks: [{ t: 'h1', text: 'Słuchawki BassLine Pro' }, { t: 'h2', text: '259 zł', anchor: 'wayback:audiomix.pl/bassline:259' }, { t: 'p', text: 'Bezprzewodowe, z redukcją szumów.' }] }] },
  ],
  records: [
    {
      registry: 'ceneo',
      keys: ['bassline', 'pro', 'sluchawk'],
      title: 'Słuchawki BassLine Pro',
      sub: '9 ofert',
      blocks: [
        { t: 'chart', title: 'Historia najniższej ceny w AudioMix (zł)', kind: 'line', unit: 'zł', points: [{ label: 'lip', value: 279 }, { label: 'sie', value: 269 }, { label: 'wrz', value: 275 }, { label: 'paź', value: 259 }, { label: 'lis', value: 265 }, { label: 'gru', value: 259 }], anchor: 'ceneo:bassline:historia' },
        { t: 'table', columns: ['Inne sklepy', 'Cena'], rows: [['ElektroDom', '265 zł'], ['MuzaSklep', '265 zł'], ['TelePunkt', '272 zł']], anchor: 'ceneo:bassline:inne-sklepy' },
      ],
    },
    { registry: 'trustpilot', keys: ['audiomix', 'pl'], title: 'AudioMix', sub: 'audiomix.pl · 3 210 opinii od 2014 roku', blocks: [{ t: 'rating', score: 4.4, text: '3 210 opinii · Doskonale', anchor: 'trustpilot:audiomix:ocena' }, { t: 'review', author: 'Paulina', info: '7 opinii', stars: 5, when: '11 grudnia 2026', text: 'Paczka następnego dnia, wszystko zgodne z opisem.' }] },
  ],
}
