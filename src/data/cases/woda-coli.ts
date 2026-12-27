import type { Case } from '../../game/types'
import { ev } from './evidence'

export const wodaColi: Case = {
  id: 'woda-coli',
  title: 'Woda nie do picia w trzech dzielnicach',
  brief: 'Jedna osoba ostrzega przed bakteriami w kranie, reszta pisze, że to panika. Wtrącił się też Grzegorz Wolny, który w każdym poście straszy. Jeśli to prawda, trzeba ostrzec ludzi od razu.',
  claim: 'Sprawdź, czy woda na Zawierzbiu, Hutniczej i Osiedlu Słonecznym nie nadaje się dziś do picia.',
  material: { kind: 'post', platform: 'Facebook', author: 'Dorota Pilch', posted: '5 godz.', url: 'www.facebook.com/groups/kamieniec/posts/woda-coli', text: 'Nie pijcie wody z kranu na Zawierzbiu, Hutniczej i Słonecznym! Są bakterie coli!', reactions: 420, comments: 187 },
  difficulty: 2,
  tags: ['podejrzany-autor', 'zdrowie'],
  correctVerdict: 'prawda',
  evidence: [
    ev('woda-sanepid', 'google-search', 'trafny', 'Wczorajszy komunikat Sanepidu wymienia te trzy dzielnice', 'Urząd, który bada wodę, sam ostrzega przed jej piciem.', 'strona:psse-kamieniec.gov.pl/woda:dzielnice', 'google:psse-kamieniec.gov.pl/woda/2026-12-16'),
    ev('woda-beczkowozy', 'google-search', 'trafny', 'Wodociągi podają, gdzie stoją beczkowozy', 'Nikt nie wysyła beczkowozów, gdy woda w kranach jest dobra.', 'strona:wodociagi-kamieniec.pl/komunikaty:beczkowozy'),
    ev('woda-badanie', 'public-data', 'trafny', 'Badanie z 16 grudnia: bakterie coli powyżej normy', 'To wynik pomiaru: norma wynosi zero, a wykryto 9 i 14.', 'dane:jakosc-wody:hutnicza'),
    ev('woda-stolowka', 'google-search', 'slaby', 'Szkoła zamknęła stołówkę', 'Pasuje, ale szkoła nie podaje powodu.', 'strona:sp2.kamieniec.edu.pl/stolowka:nieczynna'),
    ev('woda-2024', 'google-search', 'bledny', 'Komunikat wodociągów: „woda zdatna do picia”', 'Pochodzi z marca 2024 roku, więc nic nie mówi o dzisiejszej wodzie.', 'strona:wodociagi-kamieniec.pl/2024-03:zdatna'),
    ev('woda-mirek', 'google-search', 'bledny', 'Komentarz: „piję od rana i nic mi nie jest”', 'Samopoczucie jednej osoby to nie badanie, a objawy mogą przyjść później.', 'strona:facebook.com/groups/kamieniec/posts/woda-coli:nic-mi-nie-jest'),
    ev('woda-wolny', 'profile-analyzer', 'bledny', 'O wodzie pisze też Grzegorz Wolny, który ciągle straszy', 'Niewiarygodny autor nie przesądza, że akurat ta informacja jest fałszywa.', 'profil:facebook.com/grzegorz.wolny.kamieniec:woda'),
  ],
  explanation: 'To prawda: Sanepid wykrył bakterie coli w trzech dzielnicach, a wodociągi rozstawiły beczkowozy. To, że o wodzie krzyczy też ktoś, kto zwykle zmyśla, niczego nie zmienia.',
  tip: 'Sprawdzaj informację, a nie autora. Komunikaty czytaj razem z datą: stary „wszystko w porządku” potrafi zaszkodzić.',
  timeLimitSec: 360,
  virality: { shares: 730, perMinute: 90 },
}
