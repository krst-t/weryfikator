import type { WebContent } from './types'

/** Tło: miasto Kamieniec Nadrzeczny, jego urząd i lokalne media. Fikcyjne, jak wszystkie sprawy. */
export const common: WebContent = {
  sites: [
    {
      host: 'www.kamieniec.gov.pl',
      name: 'Urząd Miasta Kamieniec Nadrzeczny',
      tagline: 'Oficjalny serwis miasta',
      color: '#1f4e8c',
      font: 'sans',
      nav: [
        { label: 'Strona główna', url: 'www.kamieniec.gov.pl' },
        { label: 'Komunikaty', url: 'www.kamieniec.gov.pl/komunikaty' },
      ],
    },
    {
      host: 'kamieniec24.pl',
      name: 'Kamieniec24',
      tagline: 'Wiadomości z miasta i regionu',
      color: '#c0392b',
      font: 'serif',
      nav: [
        { label: 'Najnowsze', url: 'kamieniec24.pl' },
        { label: 'Redakcja', url: 'kamieniec24.pl/redakcja' },
      ],
    },
    {
      host: 'kamieniec-nadrzeczny.policja.gov.pl',
      name: 'Komenda Powiatowa Policji w Kamieńcu Nadrzecznym',
      tagline: 'Policja',
      color: '#0d3b66',
      font: 'sans',
      nav: [
        { label: 'Aktualności', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty' },
        { label: 'Zaginieni', url: 'kamieniec-nadrzeczny.policja.gov.pl/zaginieni' },
      ],
    },
    {
      host: 'sm.kamieniec.pl',
      name: 'Straż Miejska w Kamieńcu Nadrzecznym',
      tagline: 'tel. 986',
      color: '#283593',
      font: 'sans',
      nav: [{ label: 'Interwencje', url: 'sm.kamieniec.pl/interwencje' }],
    },
    {
      host: 'bip.kamieniec.gov.pl',
      name: 'Biuletyn Informacji Publicznej – Miasto Kamieniec Nadrzeczny',
      tagline: 'BIP',
      color: '#a4262c',
      font: 'sans',
      nav: [
        { label: 'Strona główna', url: 'bip.kamieniec.gov.pl' },
        { label: 'Uchwały 2026', url: 'bip.kamieniec.gov.pl/uchwaly-2026' },
        { label: 'Sesje rady', url: 'bip.kamieniec.gov.pl/sesje' },
      ],
    },
    { host: 'pl.wikipedia.org', name: 'Wikipedia, wolna encyklopedia', color: '#54595d', font: 'serif' },
    { host: 'www.facebook.com', name: 'Facebook', color: '#1877f2', font: 'sans' },
    { host: 'x.com', name: 'X', color: '#0f1419', font: 'sans' },
  ],
  whois: [
    {
      domain: 'google.com',
      registrar: 'MarkMonitor Inc.',
      created: '15.09.1997',
      updated: '09.08.2025',
      expires: '14.09.2028',
      registrant: 'Google LLC',
      nameservers: ['ns1.google.com', 'ns2.google.com'],
    },
    {
      domain: 'facebook.com',
      registrar: 'RegistrarSafe, LLC',
      created: '29.03.1997',
      updated: '14.01.2026',
      expires: '30.03.2034',
      registrant: 'Meta Platforms, Inc.',
      nameservers: ['a.ns.facebook.com', 'b.ns.facebook.com'],
    },
    {
      domain: 'wikipedia.org',
      registrar: 'MarkMonitor Inc.',
      created: '13.01.2001',
      updated: '12.12.2025',
      expires: '13.01.2027',
      registrant: 'Wikimedia Foundation, Inc.',
      nameservers: ['ns0.wikimedia.org', 'ns1.wikimedia.org'],
    },
  ],
  results: [
    {
      url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty',
      title: 'Aktualności – Komenda Powiatowa Policji w Kamieńcu Nadrzecznym',
      snippet: 'Komunikaty policji: zatrzymania, poszukiwania, odnalezienia, bezpieczeństwo na drogach.',
      keywords: ['polic', 'komend', 'kpp', 'komunikat', 'kamien', 'zaginion', 'poszukiw', 'zatrzym'],
    },
    {
      url: 'www.kamieniec.gov.pl/kontakt',
      title: 'Kontakt i kierownictwo – Urząd Miasta Kamieniec Nadrzeczny',
      snippet: 'Burmistrz, zastępca, sekretarz miasta i naczelnicy wydziałów: telefony i adresy e-mail.',
      keywords: ['urzad', 'kontakt', 'naczelnik', 'wydzial', 'urzednik', 'kierownictw', 'kamien', 'pracown'],
    },
    {
      url: 'bip.kamieniec.gov.pl',
      title: 'Biuletyn Informacji Publicznej – Miasto Kamieniec Nadrzeczny',
      snippet: 'Uchwały i protokoły Rady Miasta, sesje z transmisją, zarządzenia burmistrza, ogłoszenia urzędu.',
      keywords: ['bip', 'biuletyn', 'uchwal', 'sesj', 'rad', 'protokol', 'zarzadzen', 'kamien', 'burmistrz'],
    },
    {
      url: 'bip.kamieniec.gov.pl/uchwaly-2026',
      title: 'Uchwały Rady Miasta podjęte w 2026 roku – BIP Kamieniec Nadrzeczny',
      snippet: 'Wykaz uchwał Rady Miasta Kamieniec Nadrzeczny z 2026 roku z datą podjęcia i tytułem.',
      keywords: ['bip', 'uchwal', 'rad', 'kamien', 'wykaz', '2026', 'przepis', 'zakaz'],
    },
    {
      url: 'x.com/um_kamieniec',
      title: 'Urząd Miasta Kamieniec Nadrzeczny (@UM_Kamieniec) / X',
      snippet: 'Oficjalne konto Urzędu Miasta Kamieniec Nadrzeczny. Komunikaty, wydarzenia, sprawy mieszkańców.',
      keywords: ['urzad', 'miast', 'kamien', 'oficjal', 'twitter', 'konto', 'um_kamien'],
    },
    {
      url: 'pl.wikipedia.org/wiki/Kamieniec_Nadrzeczny',
      title: 'Kamieniec Nadrzeczny – Wikipedia, wolna encyklopedia',
      snippet: 'Kamieniec Nadrzeczny – miasto nad rzeką Wierną, siedziba powiatu. Liczba ludności: ok. 48 tys. Prawa miejskie od 1342 roku.',
      keywords: ['kamien', 'nadrzecz', 'miast', 'wiern', 'wiki'],
    },
    {
      url: 'www.kamieniec.gov.pl',
      title: 'Urząd Miasta Kamieniec Nadrzeczny – oficjalny serwis',
      snippet: 'Aktualności, komunikaty, uchwały rady miasta, sprawy urzędowe. Godziny pracy urzędu: pon.–pt. 7:30–15:30.',
      keywords: ['kamien', 'urzad', 'miast', 'gmin', 'komunikat', 'oficjal'],
    },
    {
      url: 'kamieniec24.pl',
      title: 'Kamieniec24 – wiadomości z Kamieńca Nadrzecznego i regionu',
      snippet: 'Najnowsze informacje z miasta: wydarzenia, komunikacja, pogoda, sport i kultura.',
      keywords: ['kamien', 'wiadomosc', 'news', 'portal', 'pogod', 'informac'],
    },
  ],
  pages: [
    {
      url: 'pl.wikipedia.org/wiki/Kamieniec_Nadrzeczny',
      title: 'Kamieniec Nadrzeczny – Wikipedia, wolna encyklopedia',
      blocks: [
        { t: 'h1', text: 'Kamieniec Nadrzeczny' },
        { t: 'p', text: 'Kamieniec Nadrzeczny – miasto nad rzeką Wierną, siedziba powiatu kamienieckiego. Liczy ok. 48 tys. mieszkańców.' },
        { t: 'h2', text: 'Historia' },
        { t: 'p', text: 'Prawa miejskie miasto otrzymało w 1342 roku. Stare Miasto z rynkiem i kamienicami leży w dolinie rzeki, dlatego w przeszłości bywało zalewane podczas wiosennych roztopów.' },
        { t: 'h2', text: 'Transport' },
        { t: 'p', text: 'Komunikację miejską obsługują dwie linie tramwajowe i czternaście linii autobusowych.' },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl',
      title: 'Urząd Miasta Kamieniec Nadrzeczny',
      // strona główna nie może podpowiadać rozwiązań spraw: tylko zwykłe sprawy urzędowe
      blocks: [
        { t: 'h1', text: 'Witamy w serwisie Urzędu Miasta' },
        { t: 'p', text: 'Urząd czynny od poniedziałku do piątku w godzinach 7:30–15:30. Kasa urzędu do 15:00.' },
        {
          t: 'links',
          title: 'Sprawy urzędowe',
          items: [
            { label: 'Dowód osobisty – jak złożyć wniosek', url: 'www.kamieniec.gov.pl/sprawy/dowod-osobisty' },
            { label: 'Urząd Stanu Cywilnego', url: 'www.kamieniec.gov.pl/sprawy/usc-godziny' },
            { label: 'Odbiór odpadów wielkogabarytowych', url: 'www.kamieniec.gov.pl/sprawy/odpady-harmonogram' },
            { label: 'Wszystkie komunikaty urzędu', url: 'www.kamieniec.gov.pl/komunikaty' },
            { label: 'Kontakt i kierownictwo urzędu', url: 'www.kamieniec.gov.pl/kontakt' },
          ],
        },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/komunikaty',
      title: 'Komunikaty – Urząd Miasta Kamieniec Nadrzeczny',
      // linki do komunikatów spraw, których treść jest ukryta, same znikają z listy (SitePage)
      blocks: [
        { t: 'h1', text: 'Komunikaty' },
        {
          t: 'links',
          title: 'Grudzień 2026',
          items: [
            { label: 'Ewakuacja w rejonie ul. Torowej', url: 'www.kamieniec.gov.pl/komunikaty/ewakuacja-torowa', date: '17.12.2026' },
            { label: 'Sytuacja hydrologiczna: stan rzeki Wierna w normie', url: 'www.kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna', date: '16.12.2026' },
            { label: 'Uwaga na fałszywe strony o „bonie energetycznym”', url: 'www.kamieniec.gov.pl/komunikaty/falszywy-bon', date: '14.12.2026' },
            { label: 'Zajęcia w Zespole Szkół Technicznych odwołane 18 grudnia', url: 'www.kamieniec.gov.pl/komunikaty/zst-zajecia-odwolane', date: '17.12.2026' },
            { label: 'Godziny pracy urzędu w okresie świątecznym', url: 'www.kamieniec.gov.pl/komunikaty/godziny-swieta', date: '10.12.2026' },
          ],
        },
        {
          t: 'links',
          title: 'Listopad 2026',
          items: [
            { label: 'Uchwała w sprawie cen biletów komunikacji miejskiej od 1 stycznia', url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027', date: '26.11.2026' },
            { label: 'Zmiana organizacji ruchu na ul. Ogrodowej', url: 'www.kamieniec.gov.pl/komunikaty/ogrodowa-ruch', date: '18.11.2026' },
          ],
        },
      ],
    },
    {
      url: 'kamieniec24.pl',
      title: 'Kamieniec24 – wiadomości z regionu',
      // strona główna portalu: zwykłe wiadomości, bez tematów spraw
      blocks: [
        { t: 'h1', text: 'Najnowsze' },
        {
          t: 'links',
          title: 'Dziś i wczoraj',
          items: [
            { label: 'Jarmark świąteczny na rynku potrwa do 23 grudnia', url: 'kamieniec24.pl/2026/12/16/jarmark-swiateczny', date: 'wczoraj' },
            { label: 'Koszykarki KS Kamieniec wygrały szósty mecz z rzędu', url: 'kamieniec24.pl/2026/12/15/koszykowka', date: '15.12.2026' },
            { label: 'Biblioteka zaprasza na ferie zimowe z książką', url: 'kamieniec24.pl/2026/12/14/ferie-biblioteka', date: '14.12.2026' },
          ],
        },
      ],
    },
    {
      url: 'kamieniec24.pl/redakcja',
      title: 'Redakcja – Kamieniec24',
      blocks: [
        { t: 'h1', text: 'Redakcja' },
        { t: 'p', text: 'Kamieniec24 wydaje Media Kamieniec sp. z o.o. Redakcja mieści się przy ul. Długiej 14.' },
        {
          t: 'links',
          title: 'Zespół',
          items: [
            { label: 'Joanna Wrona – redaktor naczelna', url: 'kamieniec24.pl/redakcja/joanna-wrona' },
            { label: 'Piotr Sadowski – wiadomości, samorząd', url: 'kamieniec24.pl/redakcja/piotr-sadowski' },
            { label: 'Ewa Malinowska – wiadomości, edukacja', url: 'kamieniec24.pl/redakcja/ewa-malinowska' },
            { label: 'Karol Bąk – sport', url: 'kamieniec24.pl/redakcja/karol-bak' },
            { label: 'Agata Lipiec – kultura i fotografia', url: 'kamieniec24.pl/redakcja/agata-lipiec' },
          ],
          anchor: 'strona:kamieniec24.pl/redakcja:zespol',
        },
        { t: 'note', text: 'Wszystkie teksty portalu podpisują członkowie redakcji. Teksty czytelników oznaczamy jako „List od czytelnika”.' },
      ],
    },
    {
      url: 'bip.kamieniec.gov.pl',
      title: 'BIP – Miasto Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Biuletyn Informacji Publicznej' },
        { t: 'p', text: 'Burmistrz Miasta: Adam Lis. Przewodnicząca Rady Miasta: Barbara Jasińska.' },
        {
          t: 'links',
          title: 'Rada Miasta',
          items: [
            { label: 'Uchwały podjęte w 2026 roku', url: 'bip.kamieniec.gov.pl/uchwaly-2026' },
            { label: 'Sesje Rady Miasta i transmisje', url: 'bip.kamieniec.gov.pl/sesje' },
            { label: 'Wnioski o warunki zabudowy', url: 'bip.kamieniec.gov.pl/warunki-zabudowy' },
            { label: 'Wydane pozwolenia na budowę i rozbiórkę', url: 'bip.kamieniec.gov.pl/pozwolenia-2026' },
          ],
        },
      ],
    },
    {
      url: 'bip.kamieniec.gov.pl/uchwaly-2026',
      title: 'Uchwały 2026 – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Uchwały Rady Miasta podjęte w 2026 roku' },
        { t: 'meta', text: 'Ostatnia aktualizacja wykazu: 27.11.2026' },
        {
          t: 'links',
          title: 'Ostatnie uchwały',
          items: [
            { label: 'Nr XXIV/312/2026 w sprawie cen biletów komunikacji miejskiej', url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027', date: '26.11.2026' },
            { label: 'Nr XXIV/311/2026 w sprawie nazwy skweru przy ul. Ogrodowej', url: 'bip.kamieniec.gov.pl/uchwaly-2026/xxiv-311', date: '26.11.2026' },
            { label: 'Nr XXIII/305/2026 w sprawie programu opieki nad zwierzętami bezdomnymi', url: 'bip.kamieniec.gov.pl/uchwaly-2026/xxiii-305', date: '29.10.2026' },
            { label: 'Nr XXIII/304/2026 w sprawie regulaminu targowiska miejskiego', url: 'bip.kamieniec.gov.pl/uchwaly-2026/xxiii-304', date: '29.10.2026' },
            { label: 'Nr XXII/298/2026 w sprawie stawek opłaty za odpady', url: 'bip.kamieniec.gov.pl/uchwaly-2026/xxii-298', date: '24.09.2026' },
            { label: 'Nr XXII/297/2026 w sprawie dotacji do wymiany źródeł ciepła', url: 'bip.kamieniec.gov.pl/uchwaly-2026/xxii-297', date: '24.09.2026' },
          ],
          anchor: 'strona:bip.kamieniec.gov.pl/uchwaly-2026:lista',
        },
      ],
    },
    {
      url: 'bip.kamieniec.gov.pl/sesje',
      title: 'Sesje Rady Miasta – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Sesje Rady Miasta' },
        {
          t: 'links',
          title: 'Sesje i transmisje',
          items: [
            { label: 'XXV sesja – 17.12.2026, transmisja na żywo', url: 'bip.kamieniec.gov.pl/sesje/xxv' },
            { label: 'XXIV sesja – 26.11.2026, nagranie', url: 'bip.kamieniec.gov.pl/sesje/xxiv' },
            { label: 'XXIII sesja – 29.10.2026, nagranie', url: 'bip.kamieniec.gov.pl/sesje/xxiii' },
          ],
        },
      ],
    },
    {
      url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty',
      title: 'Aktualności – KPP w Kamieńcu Nadrzecznym',
      // komunikaty spraw, których treść jest ukryta, same znikają z listy
      blocks: [
        { t: 'h1', text: 'Aktualności' },
        {
          t: 'links',
          title: 'Komunikaty',
          items: [
            { label: 'Duże zwierzę przy ul. Leśnej – brak innych zgłoszeń', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/zwierze-lesna', date: '17.12.2026' },
            { label: 'Niewybuch na budowie przy ul. Torowej', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/niewybuch-torowa', date: '17.12.2026' },
            { label: 'Biały bus pod szkołami – brak zgłoszeń', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/bialy-bus', date: '17.12.2026' },
            { label: 'Bezpieczne zakupy przed świętami', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/zakupy-swieta', date: '15.12.2026' },
            { label: 'Kontrole trzeźwości kierowców w weekend', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/kontrole', date: '11.12.2026' },
            { label: 'Zaginiona 15-latka odnaleziona', url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/2023-03-odnaleziona', date: '16.03.2023' },
          ],
        },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/kontakt',
      title: 'Kontakt – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Kontakt i kierownictwo urzędu' },
        { t: 'p', text: 'Urząd Miasta Kamieniec Nadrzeczny, Rynek 1. Tel. 41 555 10 00, urzad@kamieniec.gov.pl' },
        {
          t: 'links',
          title: 'Kierownictwo i wydziały',
          items: [
            { label: 'Burmistrz Miasta – Adam Lis', url: 'www.kamieniec.gov.pl/kontakt/burmistrz' },
            { label: 'Zastępca Burmistrza – Marta Kowal', url: 'www.kamieniec.gov.pl/kontakt/zastepca' },
            { label: 'Sekretarz Miasta – Jerzy Pawlak', url: 'www.kamieniec.gov.pl/kontakt/sekretarz' },
            { label: 'Wydział Gospodarki Komunalnej – naczelnik Anna Dąbek', url: 'www.kamieniec.gov.pl/kontakt/gk' },
            { label: 'Wydział Dróg i Transportu – naczelnik Robert Szulc', url: 'www.kamieniec.gov.pl/kontakt/drogi' },
            { label: 'Wydział Finansowy – naczelnik Ewelina Kruk', url: 'www.kamieniec.gov.pl/kontakt/finanse' },
          ],
          anchor: 'strona:kamieniec.gov.pl/kontakt:kierownictwo',
        },
      ],
    },
  ],
  profiles: [
    {
      url: 'x.com/um_kamieniec',
      platform: 'X',
      name: 'Urząd Miasta Kamieniec Nadrzeczny',
      handle: '@UM_Kamieniec',
      avatar: 'UM',
      bio: 'Oficjalne konto Urzędu Miasta Kamieniec Nadrzeczny. Komunikaty, wydarzenia i sprawy mieszkańców.',
      facts: ['Kamieniec Nadrzeczny', 'kamieniec.gov.pl', 'Dołączył: maj 2011'],
      stats: [
        { label: 'obserwujących', value: '9 870' },
        { label: 'wpisów', value: '4 312' },
      ],
      about: [{ text: 'Konto założone w maju 2011 r.', anchor: 'profil:x.com/um_kamieniec:zalozone' }, { text: 'Konto zweryfikowane jako konto instytucji publicznej.' }],
      posts: [
        { text: 'Jarmark świąteczny na rynku czynny codziennie do 23 grudnia, w godz. 10–20. Zapraszamy!', when: '1 dzień', stats: '12 odpowiedzi · 310 polubień' },
        { text: 'Przypominamy: urząd będzie zamknięty 24 grudnia.', when: '3 dni', stats: '4 odpowiedzi · 88 polubień' },
      ],
    },
  ],
}
