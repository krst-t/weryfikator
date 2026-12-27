import type { WebContent } from './types'

/** Sprawa „Nikt nie pochwalił jego konia z chleba”: obraz z generatora i profil, który z tego żyje. */
const PROFIL = 'www.facebook.com/piekne.dziela.rak'
const POST = `${PROFIL}/posts/88`

export const kon: WebContent = {
  results: [{ url: PROFIL, title: 'Piękne Dzieła Rąk | Facebook', snippet: 'Rzeźby z chleba, lodu i drewna. Treści tworzone przez AI.', keywords: ['kon', 'chleb', 'piekn', 'dziel', 'rak', 'rzezb', 'piekarz'] }],
  pages: [
    {
      url: POST,
      title: 'Piękne Dzieła Rąk – Facebook',
      blocks: [
        { t: 'author', name: 'Piękne Dzieła Rąk', url: PROFIL, text: '1 dzień · Publiczny' },
        { t: 'p', text: 'Mam 90 lat i sam upiekłem tego konia z chleba. Nikt mi nie pogratulował 😢' },
        { t: 'img', art: 'kon-z-chleba', file: 'kon_z_chleba.jpg' },
        { t: 'meta', text: '210 tys. reakcji · 50 tys. komentarzy: „Gratulacje, panie Stanisławie!”', anchor: 'strona:facebook.com/piekne.dziela.rak/posts/88:gratulacje' },
      ],
    },
  ],
  absences: [{ anchor: 'tineye:brak:kon-z-chleba', tool: 'tineye', art: 'kon-z-chleba' }],
  ai: { 'kon-z-chleba': { score: 93, anchor: 'ai:kon-z-chleba' } },
  profiles: [
    {
      url: PROFIL,
      platform: 'Facebook',
      name: 'Piękne Dzieła Rąk',
      avatar: 'PD',
      bio: 'Codziennie nowe dzieło! Treści tworzone przez AI.',
      bioAnchor: 'profil:facebook.com/piekne.dziela.rak:opis',
      facts: ['Twórca cyfrowy', 'Na Facebooku od: maj 2026'],
      stats: [{ label: 'obserwujących', value: '340 tys.' }],
      about: [{ text: 'Strona utworzona w maju 2026 r. Zmieniła nazwę z „Memy na każdy dzień”.' }],
      posts: [
        { text: 'Mam 90 lat i sam upiekłem tego konia z chleba. Nikt mi nie pogratulował 😢', when: '1 dzień', stats: '210 tys. reakcji' },
        { text: 'Mam 87 lat i sam wyrzeźbiłem tego orła z lodu. Nikt mi nie pogratulował 😢', when: '2 dni', stats: '160 tys. reakcji', anchor: 'profil:facebook.com/piekne.dziela.rak:podobne' },
        { text: 'Mam 93 lata i sama uszyłam tego słonia z guzików. Nikt mi nie pogratulował 😢', when: '3 dni', stats: '188 tys. reakcji', anchor: 'profil:facebook.com/piekne.dziela.rak:podobne' },
      ],
    },
  ],
}
