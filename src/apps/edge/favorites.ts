import { REGISTRIES, type Registry } from '../../data/web/registries'

export type Favorite = { label: string; url: string; letter: string; color: string }

/** Ulubione w Edge: najczęstsze narzędzia weryfikatora wprost na pasku. */
export const FAVORITES: Favorite[] = [
  { label: 'Google', url: 'www.google.com', letter: 'G', color: '#4285f4' },
  { label: 'Google Lens', url: 'lens.google.com', letter: 'L', color: '#4285f4' },
  { label: 'TinEye', url: 'tineye.com', letter: 'T', color: '#3a8ebc' },
  { label: 'WHOIS', url: 'www.whois.com/whois', letter: 'W', color: '#1d5d90' },
  { label: 'Wayback Machine', url: 'web.archive.org', letter: 'IA', color: '#2c2c2c' },
  { label: 'Mapy Google', url: 'www.google.com/maps', letter: 'M', color: '#34a853' },
]

const from = (group: Registry['group']): Favorite[] =>
  REGISTRIES.filter((r) => r.group === group).map((r) => ({ label: r.label, url: r.url, letter: r.letter, color: r.site.color }))

/** Foldery na pasku ulubionych: rejestry i narzędzia potrzebne rzadziej. */
export const FAVORITE_FOLDERS: { label: string; items: Favorite[] }[] = [
  { label: 'Linki i numery', items: [...from('links'), { label: 'Dekoder QR', url: 'dekoder-qr.pl', letter: 'Q', color: '#37474f' }] },
  { label: 'Firmy i zakupy', items: from('companies') },
  { label: 'Zdrowie i nauka', items: from('science') },
  {
    label: 'Dane i obraz',
    items: [
      { label: 'dane.gov.pl', url: 'dane.gov.pl', letter: 'D', color: '#2b5aa0' },
      { label: 'BIP Kamieńca', url: 'bip.kamieniec.gov.pl', letter: 'B', color: '#a4262c' },
      { label: 'SunCalc', url: 'www.suncalc.org', letter: '☀', color: '#ef8f00' },
      { label: 'Wykrywacz AI', url: 'wykrywacz-ai.pl', letter: 'AI', color: '#6a1b9a' },
    ],
  },
]
