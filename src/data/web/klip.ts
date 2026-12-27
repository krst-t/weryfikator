import type { WebContent } from './types'

/** Sprawa „Emeryci mnie nie obchodzą”: sześć sekund wyciętych ze środka zdania. */
const KLIP = 'www.facebook.com/kamieniec.bez.cenzury/posts/711'
const PIERWSZY = 'x.com/wiktor_sowa/status/1867702245190118'
const SESJA = 'bip.kamieniec.gov.pl/sesje/xix'

export const klip: WebContent = {
  results: [
    { url: SESJA, title: 'XIX sesja Rady Miasta, 28.05.2026: nagranie i protokół – BIP', snippet: 'Pełne nagranie obrad. Punkt 6: program dla seniorów.', keywords: ['sesj', 'xix', 'rad', 'nagran', 'protokol', 'burmistrz', 'emeryt', 'senior', 'lis', 'obrad'] },
    { url: `${SESJA}/protokol`, title: 'Protokół z XIX sesji Rady Miasta – BIP', snippet: 'Zapis wypowiedzi z obrad 28.05.2026.', keywords: ['protokol', 'sesj', 'xix', 'burmistrz', 'rad', 'emeryt', 'senior', 'lis', 'obchodz'] },
    { url: 'kamieniec24.pl/2026/12/16/burmistrz-nie-odpowiada', title: 'Burmistrz nie skomentował klipu o emerytach', date: 'wczoraj', snippet: 'Zapytaliśmy o nagranie, do zamknięcia wydania nie dostaliśmy odpowiedzi.', keywords: ['burmistrz', 'emeryt', 'klip', 'nagran', 'lis', 'kamien', 'obchodz'] },
    { url: 'kamieniec24.pl/2024/11/22/znizki-senior', title: 'Radni zmniejszyli zniżki dla seniorów na basen', date: '22 lis 2024', snippet: 'Od stycznia 2025 bilet dla seniora będzie droższy o 3 zł.', keywords: ['senior', 'emeryt', 'zniz', 'radni', 'basen', 'kamien'] },
  ],
  pages: [
    {
      url: KLIP,
      title: 'Kamieniec bez cenzury – Facebook',
      blocks: [
        { t: 'author', name: 'Kamieniec bez cenzury', text: '1 dzień · Publiczny' },
        { t: 'p', text: 'Oto co burmistrz Lis myśli o naszych rodzicach i dziadkach. Udostępnijcie każdemu seniorowi!' },
        { t: 'video', title: 'Burmistrz o emerytach', file: 'burmistrz_emeryci', seconds: 6, frames: [{ at: 0, art: 'sesja-przyciete', say: '…emeryci mnie nie obchodzą…' }, { at: 3, art: 'sesja-przyciete', say: '…nie obchodzą.' }] },
        { t: 'comment', author: 'Kamila', when: '20 godz.', text: 'Na początku obraz jakby przeskakuje, dziwnie to wygląda', anchor: 'strona:facebook.com/kamieniec.bez.cenzury/posts/711:przeskok' },
      ],
    },
    {
      url: SESJA,
      title: 'XIX sesja – BIP',
      blocks: [
        { t: 'h1', text: 'XIX sesja Rady Miasta, 28.05.2026' },
        {
          t: 'video',
          title: 'Punkt 6: program dla seniorów',
          file: 'sesja_xix',
          seconds: 24,
          frames: [
            { at: 0, art: 'sesja-pelne', say: 'Radny Duda pytał, czy zapomniałem o starszych mieszkańcach.' },
            { at: 8, art: 'sesja-pelne', say: 'Nie mogę powiedzieć, że emeryci mnie nie obchodzą, bo sam mam mamę na emeryturze.', anchor: 'wideo:sesja-xix:cale-zdanie' },
            { at: 16, art: 'sesja-pelne', say: 'Dlatego proszę o 200 tysięcy złotych na klub seniora.' },
          ],
        },
        { t: 'links', title: 'Dokumenty', items: [{ label: 'Protokół z XIX sesji', url: `${SESJA}/protokol` }] },
      ],
    },
    { url: `${SESJA}/protokol`, title: 'Protokół z XIX sesji – BIP', blocks: [{ t: 'h1', text: 'Protokół nr XIX/2026 (wyciąg)' }, { t: 'p', text: 'Pkt 6. Burmistrz A. Lis: „Nie mogę powiedzieć, że emeryci mnie nie obchodzą, bo sam mam mamę na emeryturze. Dlatego proszę o 200 tysięcy złotych na klub seniora”.', anchor: 'strona:bip.kamieniec.gov.pl/sesje/xix/protokol:zdanie' }] },
    { url: PIERWSZY, title: 'Wiktor Sowa na X', blocks: [{ t: 'author', name: 'Wiktor Sowa (@wiktor_sowa)', url: 'x.com/wiktor_sowa', text: '15 gru' }, { t: 'p', text: 'Mieszkańcy powinni to zobaczyć przed wyborami.' }, { t: 'img', art: 'sesja-przyciete', file: 'klip_lis.jpg' }] },
    { url: 'kamieniec24.pl/2026/12/16/burmistrz-nie-odpowiada', title: 'Burmistrz nie skomentował klipu – Kamieniec24', blocks: [{ t: 'meta', text: '16 grudnia 2026' }, { t: 'h1', text: 'Burmistrz nie skomentował klipu o emerytach' }, { t: 'p', text: 'Wysłaliśmy pytania do urzędu. Do zamknięcia wydania nie dostaliśmy odpowiedzi.', anchor: 'strona:kamieniec24.pl/burmistrz-nie-odpowiada:brak' }] },
    { url: 'kamieniec24.pl/2024/11/22/znizki-senior', title: 'Zniżki dla seniorów – Kamieniec24', blocks: [{ t: 'meta', text: '22 listopada 2024' }, { t: 'h1', text: 'Radni zmniejszyli zniżki dla seniorów na basen' }, { t: 'p', text: 'Od stycznia 2025 roku bilet na basen dla seniora podrożeje o 3 zł.', anchor: 'strona:kamieniec24.pl/znizki-senior:2024' }] },
  ],
  lens: {
    'sesja-przyciete': [
      { url: PIERWSZY, site: 'X', title: 'Wiktor Sowa: „Mieszkańcy powinni to zobaczyć przed wyborami”', date: '15 gru 2026 (najstarszy wynik)', anchor: 'lens:x.com/wiktor_sowa:pierwszy' },
      { url: KLIP, site: 'Facebook', title: 'Kamieniec bez cenzury', date: '16 gru 2026' },
      { url: SESJA, site: 'BIP Kamieniec Nadrzeczny', title: 'XIX sesja Rady Miasta: nagranie', date: '28 maj 2026', art: 'sesja-pelne' },
    ],
  },
  profiles: [
    { url: 'x.com/wiktor_sowa', platform: 'X', name: 'Wiktor Sowa', handle: '@wiktor_sowa', avatar: 'WS', bio: 'Kandydat na burmistrza Kamieńca. Czas na zmianę!', bioAnchor: 'profil:x.com/wiktor_sowa:kandydat', facts: ['Kamieniec Nadrzeczny', 'Dołączył: 2019'], stats: [{ label: 'obserwujących', value: '1 980' }], about: [{ text: 'Konto założone w 2019 r.' }], posts: [{ text: 'Mieszkańcy powinni to zobaczyć przed wyborami. [nagranie 0:06]', when: '15 gru', stats: '640 podań dalej' }] },
  ],
}
