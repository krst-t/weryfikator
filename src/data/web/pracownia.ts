import type { WebContent } from './types'

/** Sprawa „Rodzinna pracownia zamyka się po 40 latach”: wzruszająca historia i torebki z hurtowni. */
const SKLEP = 'zofia-i-syn.shop'
const POST = 'www.facebook.com/zofiaisyn/posts/18'
const HURT = 'hurtownia-torebek-asia.com/oferta/torebka-retro-771'

export const pracownia: WebContent = {
  sites: [
    { host: SKLEP, name: 'Zofia i Syn', tagline: 'Ręcznie szyte torebki od 1986 roku', color: '#6d4c41', font: 'serif', nav: [{ label: 'Torebki', url: SKLEP }], footer: [{ label: 'Regulamin i zwroty', url: `${SKLEP}/regulamin` }] },
    { host: 'hurtownia-torebek-asia.com', name: 'Asia Bags Wholesale', tagline: 'Min. order 10 pcs', color: '#d84315', font: 'sans' },
  ],
  results: [
    { url: SKLEP, title: 'Zofia i Syn – wyprzedaż ręcznie szytych torebek, −80%', snippet: 'Po 40 latach zamykamy rodzinną pracownię. Ostatnie sztuki.', keywords: ['zofia', 'syn', 'torebk', 'pracowni', 'wyprzedaz', 'recznie', 'szyt'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Zofia i Syn – Facebook',
      blocks: [
        { t: 'author', name: 'Zofia i Syn', text: 'Sponsorowane' },
        { t: 'p', text: 'Po 40 latach zamykamy rodzinną pracownię 💔 Mama szyła każdą torebkę ręcznie. Ostatnie sztuki −80%: zofia-i-syn.shop' },
        { t: 'img', art: 'pracownia', file: 'pani_zofia.jpg' },
        { t: 'comment', author: 'Bożena', when: '2 godz.', text: 'Zamówiłam dwie, żeby wesprzeć panią Zofię ❤️' },
      ],
    },
    {
      url: SKLEP,
      title: 'Zofia i Syn',
      blocks: [
        { t: 'h1', text: 'Torebka „Wanda”, ręcznie szyta' },
        { t: 'img', art: 'torebka', file: 'torebka_wanda.jpg', caption: 'Było 995 zł, jest 199 zł. Zostały 3 sztuki!' },
        { t: 'rating', score: 4.9, text: '1 284 opinie klientek', anchor: 'strona:zofia-i-syn.shop:opinie' },
        { t: 'p', text: 'Nasza pracownia działa od 1986 roku. Pani Zofia i jej syn Tomasz dziękują za wszystkie lata.' },
      ],
    },
    {
      url: `${SKLEP}/regulamin`,
      title: 'Regulamin – Zofia i Syn',
      blocks: [
        { t: 'h1', text: 'Zwroty' },
        { t: 'p', text: 'Klient odsyła towar na własny koszt do magazynu w Shenzhen (Chiny). Koszt przesyłki około 180 zł. Zwrot pieniędzy do 60 dni.', anchor: 'strona:zofia-i-syn.shop/regulamin:zwroty' },
      ],
    },
    { url: HURT, title: 'Retro handbag 771 – Asia Bags Wholesale', blocks: [{ t: 'h1', text: 'Retro handbag no. 771' }, { t: 'img', art: 'torebka', file: 'handbag_771.jpg', caption: 'PU leather, factory price' }, { t: 'p', text: '6,40 USD za sztukę (ok. 25 zł), minimalne zamówienie 10 sztuk.' }] },
  ],
  lens: { torebka: [{ url: HURT, site: 'Asia Bags Wholesale', title: 'Retro handbag 771: 6,40 USD (ok. 25 zł)', date: 'mar 2024', anchor: 'lens:hurtownia-torebek-asia.com/771' }, { url: SKLEP, site: 'Zofia i Syn', title: 'Torebka „Wanda”, ręcznie szyta: 199 zł' }] },
  tineye: { torebka: [{ url: HURT, site: 'hurtownia-torebek-asia.com', title: 'Retro handbag 771', firstSeen: '08.03.2024', size: '1600 × 1000', anchor: 'tineye:hurtownia-torebek-asia.com/771' }] },
  absences: [
    { anchor: 'tineye:brak:pani-zofia', tool: 'tineye', art: 'pracownia' },
    { anchor: 'ceidg:brak:zofia-i-syn', tool: 'ceidg', keywords: ['zofia', 'syn', 'pracowni', 'torebk'] },
  ],
  whois: [{ domain: 'zofia-i-syn.shop', registrar: 'QuickNames Ltd.', created: '12.11.2026', updated: '12.11.2026', expires: '12.11.2027', registrant: 'Dane ukryte', nameservers: ['ns1.quickdns.top', 'ns2.quickdns.top'], anchors: { created: 'whois:zofia-i-syn.shop:created' } }],
  records: [
    {
      registry: 'reklamy',
      keys: ['zofia', 'syn', 'globaltrend', 'torebk', 'pracowni', 'shop'],
      title: 'Zofia i Syn',
      sub: 'Reklamodawca: GlobalTrend Ltd. (Hongkong)',
      blocks: [
        { t: 'p', text: 'Aktywna od 14.11.2026 · Polska: „Po 40 latach zamykamy rodzinną pracownię…”' },
        { t: 'table', columns: ['Inne reklamy tego reklamodawcy', 'Kraj'], rows: [['„Žofie a syn: po 40 letech zavíráme rodinnou dílnu…”', 'Czechy'], ['„Sophie & Sohn: nach 40 Jahren schließen wir…”', 'Niemcy']], anchor: 'reklamy:globaltrend:inne-kraje' },
      ],
    },
  ],
}
