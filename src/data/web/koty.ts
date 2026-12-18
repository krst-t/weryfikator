import type { WebContent } from './types'

/** Sprawa „Zakaz kotów w tramwajach”: tekst z serwisu satyrycznego. */
export const koty: WebContent = {
  sites: [
    {
      host: 'glosabsurdu.pl',
      name: 'Głos Absurdu',
      tagline: 'Wiadomości, które mogłyby być prawdziwe',
      color: '#6c3483',
      font: 'serif',
      nav: [
        { label: 'Najnowsze', url: 'glosabsurdu.pl' },
        { label: 'O nas', url: 'glosabsurdu.pl/o-nas' },
      ],
    },
    { host: 'naszepetycje.pl', name: 'NaszePetycje.pl', tagline: 'Podpisz i zmieniaj świat', color: '#16a085', font: 'sans' },
  ],
  results: [
    {
      url: 'glosabsurdu.pl/kamieniec-zakaz-kotow',
      title: 'Kamieniec Nadrzeczny zakazuje kotów w tramwajach. Psy będą musiały zdać egzamin',
      date: '1 dzień temu',
      snippet: 'Radni tłumaczą, że koty zajmują najlepsze miejsca przy oknie i patrzą na pasażerów z wyższością.',
      keywords: ['kot', 'tramwaj', 'zakaz', 'kamien', 'pies', 'psy', 'egzamin'],
    },
    {
      url: 'glosabsurdu.pl/o-nas',
      title: 'O nas – Głos Absurdu',
      snippet: 'Głos Absurdu to serwis satyryczny. Wszystkie publikowane tu teksty są fikcyjne i powstają dla rozrywki.',
      keywords: ['glos', 'absurd', 'satyr', 'nas', 'redakc'],
      anchor: 'google:glosabsurdu.pl/o-nas',
    },
    {
      url: 'naszepetycje.pl/nie-dla-zakazu-kotow',
      title: 'Petycja: Nie dla zakazu kotów w tramwajach! · NaszePetycje.pl',
      date: '20 godz. temu',
      snippet: '2 tys. osób podpisało. Domagamy się natychmiastowego wycofania skandalicznego zakazu…',
      keywords: ['kot', 'tramwaj', 'zakaz', 'petyc', 'podpis', 'kamien'],
      anchor: 'google:naszepetycje.pl/nie-dla-zakazu-kotow',
    },
    {
      url: 'www.mpk-kamieniec.pl/regulamin-zwierzeta',
      title: 'Przewóz zwierząt – regulamin przewozu MPK Kamieniec Nadrzeczny',
      date: '3 sty 2025',
      snippet: 'Małe zwierzęta domowe, w tym koty, przewozimy bezpłatnie w transporterach. Psy na smyczy i w kagańcu, z biletem ulgowym.',
      keywords: ['kot', 'tramwaj', 'zwierz', 'pies', 'psy', 'regulamin', 'przewoz', 'mpk', 'autobus', 'komunikac', 'zakaz'],
      anchor: 'google:mpk-kamieniec.pl/regulamin-zwierzeta',
    },
  ],
  pages: [
    {
      url: 'www.mpk-kamieniec.pl/regulamin-zwierzeta',
      title: 'Przewóz zwierząt – MPK Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Regulamin przewozu · obowiązuje od 3 stycznia 2025' },
        { t: 'h1', text: 'Przewóz zwierząt w tramwajach i autobusach' },
        {
          t: 'p',
          text: '§ 12. Małe zwierzęta domowe, w tym koty, pasażer może przewozić bezpłatnie w transporterze, który trzyma na kolanach albo przy sobie.',
          anchor: 'strona:mpk-kamieniec.pl/regulamin-zwierzeta:koty',
        },
        { t: 'p', text: '§ 13. Psa można przewozić na smyczy i w kagańcu. Za psa płaci się jak za bilet ulgowy.' },
        { t: 'note', text: 'Pytania o regulamin: biuro obsługi klienta MPK, ul. Torowa 12.' },
      ],
    },
    {
      url: 'glosabsurdu.pl/2021/06/kot-kontroler-biletow',
      title: 'Kot zatrudniony jako kontroler biletów – Głos Absurdu',
      blocks: [
        { t: 'meta', text: 'Kraj · 4 czerwca 2021' },
        { t: 'h1', text: 'Kot zatrudniony jako kontroler biletów. „Nikt nie odważy się jechać na gapę”' },
        { t: 'img', art: 'cat-tram', file: 'kot_kontroler.jpg', caption: 'Nowy kontroler podczas pierwszego dnia pracy' },
        { t: 'p', text: 'Przewoźnik zapewnia, że kot przeszedł szkolenie z obsługi kasownika, choć na razie woli na nim spać.' },
      ],
    },
    {
      url: 'glosabsurdu.pl',
      title: 'Głos Absurdu',
      blocks: [
        {
          t: 'links',
          title: 'Najnowsze',
          items: [
            { label: 'Kamieniec Nadrzeczny zakazuje kotów w tramwajach', url: 'glosabsurdu.pl/kamieniec-zakaz-kotow', date: 'wczoraj' },
            { label: 'Naukowcy: poniedziałek zostanie przeniesiony na środę', url: 'glosabsurdu.pl', date: '3 dni temu' },
            { label: 'Z archiwum: kot zatrudniony jako kontroler biletów', url: 'glosabsurdu.pl/2021/06/kot-kontroler-biletow', date: '4 czerwca 2021' },
            { label: 'Gołębie z rynku domagają się podwyżki', url: 'glosabsurdu.pl', date: 'tydzień temu' },
          ],
        },
      ],
    },
    {
      url: 'glosabsurdu.pl/kamieniec-zakaz-kotow',
      title: 'Kamieniec zakazuje kotów w tramwajach – Głos Absurdu',
      blocks: [
        { t: 'meta', text: 'Kraj · wczoraj' },
        { t: 'h1', text: 'Kamieniec Nadrzeczny zakazuje kotów w tramwajach. Psy będą musiały zdać egzamin z kultury jazdy' },
        { t: 'lead', text: 'Radni tłumaczą, że koty zajmują najlepsze miejsca przy oknie i patrzą na pasażerów z wyższością.' },
        { t: 'img', art: 'cat-tram', file: 'kot_tramwaj.jpg', caption: 'Pasażer, który od stycznia pojedzie pieszo' },
        { t: 'p', text: '„Kot nie kasuje biletu, a jednak zawsze siedzi” – mówi przewodniczący komisji ds. sprawiedliwości siedzeniowej.' },
        { t: 'p', text: 'Psy będą mogły jeździć po zdaniu egzaminu z kultury jazdy, obejmującego m.in. niemerdanie ogonem w godzinach szczytu.' },
      ],
    },
    {
      url: 'glosabsurdu.pl/o-nas',
      title: 'O nas – Głos Absurdu',
      blocks: [
        { t: 'h1', text: 'O nas' },
        { t: 'p', text: 'Głos Absurdu to serwis satyryczny. Wszystkie publikowane tu teksty są fikcyjne i powstają dla rozrywki.', anchor: 'strona:glosabsurdu.pl/o-nas:satyra' },
        { t: 'p', text: 'Podobieństwo do prawdziwych osób i wydarzeń jest zamierzone, ale nie należy go brać dosłownie.' },
      ],
    },
    {
      url: 'naszepetycje.pl/nie-dla-zakazu-kotow',
      title: 'Petycja: Nie dla zakazu kotów w tramwajach!',
      blocks: [
        { t: 'h1', text: 'Nie dla zakazu kotów w tramwajach!' },
        { t: 'meta', text: '2 tys. podpisów · cel: 5 tys.', anchor: 'strona:naszepetycje.pl/nie-dla-zakazu-kotow:podpisy' },
        { t: 'p', text: 'Domagamy się natychmiastowego wycofania skandalicznego zakazu wprowadzania kotów do tramwajów w Kamieńcu Nadrzecznym!' },
        { t: 'note', text: 'Autorka petycji podaje jako źródło artykuł z serwisu glosabsurdu.pl.' },
      ],
    },
  ],
  lens: {
    'cat-tram': [
      {
        url: 'glosabsurdu.pl/kamieniec-zakaz-kotow',
        site: 'Głos Absurdu',
        title: 'Kamieniec Nadrzeczny zakazuje kotów w tramwajach',
        date: '1 dzień temu',
      },
      { url: 'naszepetycje.pl/nie-dla-zakazu-kotow', site: 'NaszePetycje.pl', title: 'Petycja: Nie dla zakazu kotów w tramwajach!', date: '20 godz. temu' },
      { url: 'glosabsurdu.pl/2021/06/kot-kontroler-biletow', site: 'Głos Absurdu', title: 'Kot zatrudniony jako kontroler biletów', date: '4 cze 2021' },
    ],
  },
  tineye: {
    'cat-tram': [
      {
        url: 'glosabsurdu.pl/2021/06/kot-kontroler-biletow',
        site: 'glosabsurdu.pl',
        title: 'Kot zatrudniony jako kontroler biletów – Głos Absurdu',
        firstSeen: '04.06.2021',
        size: '1920 × 1280',
        anchor: 'tineye:glosabsurdu.pl/2021/06/kot-kontroler-biletow',
      },
      { url: 'glosabsurdu.pl/kamieniec-zakaz-kotow', site: 'glosabsurdu.pl', title: 'Kamieniec zakazuje kotów w tramwajach – Głos Absurdu', firstSeen: '16.12.2026', size: '1920 × 1280' },
      { url: 'naszepetycje.pl/nie-dla-zakazu-kotow', site: 'naszepetycje.pl', title: 'Petycja: Nie dla zakazu kotów w tramwajach!', firstSeen: '16.12.2026', size: '800 × 533' },
    ],
  },
  whois: [
    {
      domain: 'glosabsurdu.pl',
      registrar: 'Domeny Regionalne sp. z o.o.',
      created: '04.03.2014',
      updated: '01.03.2026',
      expires: '04.03.2027',
      registrant: 'Wydawnictwo Głos Absurdu sp. z o.o. (wydawca serwisu satyrycznego)',
      nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'],
      anchors: { created: 'whois:glosabsurdu.pl:created', registrant: 'whois:glosabsurdu.pl:registrant' },
    },
    {
      domain: 'naszepetycje.pl',
      registrar: 'WebDomeny24 sp. z o.o.',
      created: '09.10.2017',
      updated: '07.10.2026',
      expires: '09.10.2027',
      registrant: 'Fundacja Petycje Obywatelskie',
      nameservers: ['ns1.webdomeny24.net', 'ns2.webdomeny24.net'],
    },
  ],
  archive: [
    {
      url: 'glosabsurdu.pl',
      snapshots: ['2014-03-20 12:01', '2015-07-02 08:44', '2017-01-11 19:20', '2019-05-30 10:05', '2021-06-04 09:12', '2023-02-14 15:37', '2025-09-08 11:50', '2026-12-16 07:30'].map(
        (at) => ({
          at,
          title: 'Głos Absurdu',
          blocks: [
            { t: 'h1', text: 'Głos Absurdu – wiadomości, które mogłyby być prawdziwe' },
            { t: 'p', text: 'Serwis satyryczny. Nie wierz we wszystko, co czytasz – zwłaszcza tutaj.' },
          ],
        }),
      ),
    },
    {
      url: 'glosabsurdu.pl/o-nas',
      snapshots: ['2014-04-02 10:15', '2018-11-23 13:02', '2022-08-01 17:44', '2026-10-05 09:21'].map((at) => ({
        at,
        title: 'O nas – Głos Absurdu',
        blocks: [
            { t: 'h1', text: 'O nas' },
            { t: 'p', text: 'Głos Absurdu to serwis satyryczny. Wszystkie publikowane tu teksty są fikcyjne i powstają dla rozrywki.' },
          ],
      })),
    },
  ],
}
