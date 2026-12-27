import type { WebContent } from './types'

/** Sprawa „Alert RCB przy bezchmurnym niebie”: prawdziwe ostrzeżenie na wieczór, w południe świeci słońce. */
const RCB = 'www.gov.pl/web/rcb/uwaga-silny-wiatr-1712'
const POST = 'x.com/rafal_kmn/status/1868511022447310'

export const alert: WebContent = {
  sites: [
    { host: 'www.gov.pl', name: 'Portal Gov.pl', tagline: 'Serwis Rzeczypospolitej Polskiej', color: '#c8102e', font: 'sans' },
    { host: 'meteo.imgw.pl', name: 'IMGW-PIB', tagline: 'Ostrzeżenia meteorologiczne', color: '#01579b', font: 'sans' },
  ],
  threads: [
    {
      id: 'alert-sms',
      app: 'SMS',
      name: 'ALERT RCB',
      owner: 'telefon redakcji',
      messages: [
        { from: 'date', text: 'dzisiaj' },
        { from: 'them', text: 'Uwaga! Dzis (17.12) wieczorem i w nocy silny wiatr. Mozliwe przerwy w dostawie pradu. Jesli mozesz, zostan w domu. Zabezpiecz rzeczy, ktore moze porwac wiatr.', when: '11:02', anchor: 'sms:alert-rcb:tresc' },
      ],
    },
  ],
  results: [
    { url: RCB, title: 'Uwaga! Silny wiatr – Rządowe Centrum Bezpieczeństwa', date: '1 godz. temu', snippet: 'SMS-owy Alert RCB o silnym wietrze wysłano do odbiorców w 9 powiatach, w tym w kamienieckim.', keywords: ['alert', 'rcb', 'wiatr', 'silny', 'sms', 'ostrzez', 'wichur', 'uwaga'], anchor: 'google:gov.pl/web/rcb/uwaga-silny-wiatr' },
    { url: 'meteo.imgw.pl/ostrzezenia', title: 'Ostrzeżenia meteorologiczne – IMGW-PIB', date: 'dzisiaj', snippet: 'Obowiązujące ostrzeżenia dla powiatów: zjawisko, stopień, godziny.', keywords: ['imgw', 'ostrzez', 'wiatr', 'pogod', 'meteo', 'alert', 'silny', 'powiat'] },
    { url: 'kamieniec24.pl/2026/12/17/silny-wiatr', title: 'Wieczorem silny wiatr. RCB wysłało alert', date: '40 min temu', snippet: 'Rządowe Centrum Bezpieczeństwa ostrzega mieszkańców powiatu przed wichurą.', keywords: ['wiatr', 'alert', 'rcb', 'kamien', 'silny', 'pogod', 'wichur'] },
    { url: 'sprawdzfakty.info/2024/08/falszywe-alerty-rcb', title: 'Uwaga na fałszywe „Alerty RCB” z linkiem', date: '14 sie 2024', snippet: 'Oszuści rozsyłają SMS-y podszywające się pod RCB. W treści jest link do „listy ewakuacyjnej”.', keywords: ['alert', 'rcb', 'falsz', 'sms', 'link', 'fejk'] },
  ],
  pages: [
    { url: POST, title: 'Rafał na X: „Alert RCB to fejk”', blocks: [{ t: 'author', name: 'Rafał (@rafal_kmn)', text: '1 godz.' }, { t: 'p', text: 'Dostałem Alert RCB o wichurze, a za oknem to 👇 Fejk jak nic, znowu nas straszą' }, { t: 'img', art: 'niebo', file: 'niebo_kamieniec.jpg', anchor: 'strona:x.com/rafal_kmn:niebo' }, { t: 'comment', author: 'Marzena', when: '40 min', text: 'U mnie też świeci słońce, nie wierzcie w to' }] },
    { url: RCB, title: 'Silny wiatr – RCB', blocks: [{ t: 'meta', text: 'Alert RCB · 17.12.2026, 11:00' }, { t: 'h1', text: 'Uwaga! Silny wiatr' }, { t: 'p', text: 'Treść alertu: „Uwaga! Dziś (17.12) wieczorem i w nocy silny wiatr. Możliwe przerwy w dostawie prądu…”. Odbiorcy: powiaty brzozowski, kamieniecki i 7 innych.', anchor: 'strona:gov.pl/web/rcb/uwaga-silny-wiatr:tresc' }] },
    { url: 'meteo.imgw.pl/ostrzezenia', title: 'Ostrzeżenia – IMGW-PIB', blocks: [{ t: 'h1', text: 'Obowiązujące ostrzeżenia' }, { t: 'table', columns: ['Powiat', 'Zjawisko', 'Ważne'], rows: [['brzozowski', 'silny wiatr, 2. stopień', '17.12 od 17:00 do 18.12, 5:00'], ['kamieniecki', 'silny wiatr, 2. stopień', '17.12 od 18:00 do 18.12, 6:00'], ['jastrzębiński', 'brak ostrzeżeń', '–']], anchors: { 1: 'strona:meteo.imgw.pl/ostrzezenia:kamieniecki' } }] },
    { url: 'kamieniec24.pl/2026/12/17/silny-wiatr', title: 'Silny wiatr – Kamieniec24', blocks: [{ t: 'meta', text: 'Pogoda · 17 grudnia 2026, 11:20' }, { t: 'h1', text: 'Wieczorem silny wiatr' }, { t: 'lead', text: 'Rządowe Centrum Bezpieczeństwa wysłało alert do mieszkańców powiatu kamienieckiego.', anchor: 'strona:kamieniec24.pl/2026/12/17/silny-wiatr:lead' }] },
    { url: 'sprawdzfakty.info/2024/08/falszywe-alerty-rcb', title: 'Fałszywe alerty – SprawdźFakty', blocks: [{ t: 'meta', text: '14 sierpnia 2024' }, { t: 'h1', text: 'Uwaga na fałszywe „Alerty RCB” z linkiem' }, { t: 'lead', text: 'W sierpniu 2024 roku oszuści rozsyłali SMS-y podszywające się pod RCB, z linkiem do „listy ewakuacyjnej”.', anchor: 'strona:sprawdzfakty.info/falszywe-alerty-rcb:lead' }] },
  ],
}
