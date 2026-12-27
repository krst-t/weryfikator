import type { WebContent } from './types'

/** Sprawa „Znany prezenter poleca inwestycję”: przerobione nagranie z wywiadu o gotowaniu. Prezenter i firma są zmyśleni. */
const POST = 'www.facebook.com/profitmax.official/posts/7'
const ORYGINAL = 'smakowisko.tv/odcinki/112-borys-zawada-o-pierogach'

export const inwestycja: WebContent = {
  sites: [{ host: 'smakowisko.tv', name: 'Smakowisko TV', tagline: 'Gotowanie i rozmowy', color: '#d84315', font: 'sans' }],
  results: [
    { url: ORYGINAL, title: 'Odc. 112: Borys Zawada o pierogach babci – Smakowisko TV', date: '14 maj 2023', snippet: 'Prezenter zdradza przepis na farsz i opowiada o rodzinnej kuchni.', keywords: ['borys', 'zawada', 'pierog', 'smakowisk', 'wywiad', 'prezenter', 'gotowan'] },
    { url: 'x.com/borys_zawada', title: 'Borys Zawada (@borys_zawada) / X', snippet: 'Oficjalne konto prezentera. „Uwaga na fałszywe nagranie…”', keywords: ['borys', 'zawada', 'prezenter', 'oficjal', 'konto'] },
  ],
  pages: [
    {
      url: POST,
      title: 'ProfitMax – Facebook',
      blocks: [
        { t: 'author', name: 'ProfitMax', text: 'Sponsorowane' },
        { t: 'p', text: 'Borys Zawada ujawnia, jak zarabia 8000 zł miesięcznie z wpłaty 1000 zł! Tylko dziś rejestracja jest bezpłatna.' },
        {
          t: 'video',
          title: 'Borys Zawada poleca ProfitMax',
          file: 'zawada_profitmax',
          seconds: 12,
          frames: [
            { at: 0, art: 'prezenter', say: 'Kochani, zdradzę wam mój sekret.' },
            { at: 4, art: 'prezenter-gest', say: 'Wpłaciłem tysiąc złotych do ProfitMax i co miesiąc dostaję osiem tysięcy.' },
            { at: 9, art: 'prezenter', say: 'Kliknijcie link, zanim to usuną.' },
          ],
        },
        { t: 'comment', author: 'Ewelina', when: '1 godz.', text: 'Usta mu się ruszają inaczej niż głos, zwróćcie uwagę', anchor: 'strona:facebook.com/profitmax/posts/7:usta' },
        { t: 'comment', author: 'Janusz Zadowolony', when: '1 godz.', text: 'Ja już zarobiłem 5400 zł!!! Polecam! (i 312 podobnych komentarzy)', anchor: 'strona:facebook.com/profitmax/posts/7:zyski' },
      ],
    },
    {
      url: ORYGINAL,
      title: 'Odc. 112: Borys Zawada – Smakowisko TV',
      blocks: [
        { t: 'meta', text: 'Odcinek 112 · 14 maja 2023' },
        { t: 'h1', text: 'Borys Zawada o pierogach babci' },
        { t: 'video', title: 'Odcinek 112', file: 'smakowisko_112', seconds: 8, frames: [{ at: 0, art: 'prezenter-kuchnia', say: 'Kochani, zdradzę wam sekret pierogów mojej babci.' }, { at: 4, art: 'prezenter-kuchnia', say: 'Farsz musi odpocząć całą noc.' }] },
      ],
    },
  ],
  lens: {
    prezenter: [{ url: ORYGINAL, site: 'Smakowisko TV', title: 'Odc. 112: Borys Zawada o pierogach babci', date: '14 maj 2023', art: 'prezenter-kuchnia', anchor: 'lens:smakowisko.tv/112' }],
    'prezenter-gest': [{ url: ORYGINAL, site: 'Smakowisko TV', title: 'Odc. 112: Borys Zawada o pierogach babci', date: '14 maj 2023', art: 'prezenter-kuchnia', anchor: 'lens:smakowisko.tv/112' }],
  },
  ai: { prezenter: { score: 52, anchor: 'ai:prezenter' }, 'prezenter-gest': { score: 52, anchor: 'ai:prezenter' } },
  profiles: [
    {
      url: 'x.com/borys_zawada',
      platform: 'X',
      name: 'Borys Zawada',
      handle: '@borys_zawada',
      avatar: 'BZ',
      bio: 'Prezenter telewizyjny. Oficjalne konto.',
      facts: ['Dołączył: styczeń 2012', 'Konto zweryfikowane'],
      stats: [{ label: 'obserwujących', value: '318 tys.' }],
      about: [{ text: 'Konto założone w styczniu 2012 r.' }],
      posts: [
        { text: 'Uwaga: krąży nagranie, w którym „polecam” ProfitMax. To nie ja, głos i słowa są podrobione. Nigdy nie reklamowałem żadnej inwestycji.', when: '4 godz.', stats: '12 tys. podań dalej', anchor: 'profil:x.com/borys_zawada:to-nie-ja' },
        { text: 'W niedzielę wracamy z nowym sezonem!', when: '2 dni', stats: '1,2 tys. polubień' },
      ],
    },
  ],
  records: [{ registry: 'knf', keys: ['profitmax', 'profit', 'max'], title: 'ProfitMax', sub: 'Wpis na listę: 02.12.2026', blocks: [{ t: 'p', text: 'Zawiadomienie do prokuratury: prowadzenie działalności maklerskiej bez zezwolenia.', anchor: 'knf:profitmax' }] }],
}
