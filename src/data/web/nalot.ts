import type { WebContent } from './types'

/** Sprawa „Nalot nagrany telefonem”: fragment gry komputerowej podpisany nazwą miasta objętego wojną. Miasto i gra są zmyślone. */
const POST = 'x.com/front_live_pl/status/1868377120044981'
const ORYGINAL = 'www.youtube.com/watch?v=sh2-noc-9'

export const nalot: WebContent = {
  sites: [{ host: 'www.youtube.com', name: 'YouTube', color: '#c4302b', font: 'sans' }],
  results: [
    { url: 'swiat-w-skrocie.pl/alarm-nowohrad', title: 'Alarm przeciwlotniczy w Nowohradzie', date: 'dzisiaj', snippet: 'W nocy przez dwie godziny wyły syreny. O zniszczeniach nie poinformowano.', keywords: ['nowohrad', 'alarm', 'nalot', 'rakiet', 'noc', 'syren', 'wojn'] },
    { url: ORYGINAL, title: 'Steel Horizon 2: misja 9, nocny atak – YouTube', date: '6 lis 2023', snippet: 'Rozgrywka bez komentarza, 4K.', keywords: ['steel', 'horizon', 'gra', 'misja', 'nocny', 'atak', 'rozgrywk'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Front Live na X',
      blocks: [
        { t: 'author', name: 'Front Live ✔ (@front_live_pl)', url: 'x.com/front_live_pl', text: '5 godz.' },
        { t: 'p', text: 'PILNE! Nowohrad dziś w nocy, nagranie mieszkańca. Dziesiątki rakiet!' },
        { t: 'video', title: 'Nowohrad, dziś w nocy', file: 'nowohrad_noc', seconds: 8, frames: [{ at: 0, art: 'nalot' }, { at: 4, art: 'nalot' }] },
        { t: 'comment', author: 'Kornel', when: '4 godz.', text: 'Czemu to takie rozmazane? Kto dziś nagrywa w takiej jakości', anchor: 'strona:x.com/front_live_pl:jakosc' },
      ],
    },
    {
      url: ORYGINAL,
      title: 'Steel Horizon 2: misja 9 – YouTube',
      blocks: [
        { t: 'h1', text: 'Steel Horizon 2: misja 9, nocny atak (4K, bez komentarza)' },
        { t: 'meta', text: 'GraczMaks · 6 listopada 2023 · 1,2 mln wyświetleń' },
        { t: 'video', title: 'Misja 9', file: 'sh2_misja9', seconds: 30, frames: [{ at: 0, art: 'nalot' }] },
        { t: 'p', text: 'Opis: przejście misji 9 w grze Steel Horizon 2 na najwyższych ustawieniach grafiki.', anchor: 'strona:youtube.com/sh2-noc-9:opis' },
      ],
    },
    { url: 'swiat-w-skrocie.pl/alarm-nowohrad', title: 'Alarm w Nowohradzie – Świat w skrócie', blocks: [{ t: 'meta', text: '17 grudnia 2026' }, { t: 'h1', text: 'Alarm przeciwlotniczy w Nowohradzie' }, { t: 'p', text: 'W nocy przez dwie godziny wyły syreny. Władze nie poinformowały o zniszczeniach.', anchor: 'strona:swiat-w-skrocie.pl/alarm-nowohrad:lead' }] },
  ],
  lens: { nalot: [{ url: ORYGINAL, site: 'YouTube', title: 'Steel Horizon 2: misja 9, nocny atak', date: '6 lis 2023', anchor: 'lens:youtube.com/sh2-noc-9' }, { url: POST, site: 'X', title: 'Front Live', date: '5 godz. temu' }] },
  profiles: [
    { url: 'x.com/front_live_pl', platform: 'X', name: 'Front Live ✔', handle: '@front_live_pl', avatar: 'FL', bio: 'Relacje na żywo z frontu 24/7', facts: ['Dołączył: październik 2026'], stats: [{ label: 'obserwujących', value: '61 tys.' }], about: [{ text: 'Konto ma niebieski znaczek (abonament płatny).', anchor: 'profil:x.com/front_live_pl:znaczek' }], posts: [{ text: 'PILNE! Nowohrad dziś w nocy, nagranie mieszkańca.', when: '5 godz.', stats: '19 tys. podań dalej' }] },
  ],
}
