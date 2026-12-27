// To zbiór rysunków, a nie moduł komponentów: szybkie odświeżanie nie ma tu znaczenia.
/* oxlint-disable react/only-export-components */
import type { ReactElement } from 'react'
import type { ArtId } from '../game/types'

/** Ilustracje spraw z etapów 3–5. Osoby są narysowane i zmyślone. */

const SANS = 'Segoe UI, sans-serif'
const T = ({ x, y, s = 12, c = '#222', b, a, children }: { x: number; y: number; s?: number; c?: string; b?: boolean; a?: 'middle' | 'end'; children: string }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={b ? 700 : 400} textAnchor={a} fontFamily={SANS}>
    {children}
  </text>
)

/** Popiersie: rysunkowa osoba, bez podobieństwa do kogokolwiek. */
function Bust({ x = 200, y = 110, skin = '#e8b994', hair = '#5d4037', top = '#455a64', long = false, k = 1 }: { x?: number; y?: number; skin?: string; hair?: string; top?: string; long?: boolean; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {long && <path d="M-40 -8 q-6 -52 40 -52 q46 0 40 52 v52 h-80 z" fill={hair} />}
      <path d="M-74 140 q0 -80 74 -80 q74 0 74 80 z" fill={top} />
      <rect x="-13" y="34" width="26" height="34" fill={skin} />
      <ellipse rx="32" ry="40" fill={skin} />
      <path d="M-34 -6 q0 -40 34 -40 q34 0 34 40 q-14 -22 -34 -22 q-20 0 -34 22 z" fill={hair} />
      <circle cx="-12" cy="0" r="3" fill="#333" />
      <circle cx="12" cy="0" r="3" fill="#333" />
      <path d="M-10 18 q10 8 20 0" stroke="#a0523d" strokeWidth="2.5" fill="none" />
    </g>
  )
}

function Parkometr({ sticker }: { sticker: boolean }) {
  return (
    <>
      <rect width="400" height="250" fill={sticker ? '#c3ccd3' : '#b6d3ea'} />
      <rect y="60" width="400" height="120" fill="#cbb48f" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={14 + i * 68} y="80" width="30" height="44" fill="#53616d" />
      ))}
      <rect y="180" width="400" height="70" fill="#8d8d8d" />
      <rect x="140" y="20" width="120" height="230" rx="8" fill="#2f5d8c" />
      <rect x="152" y="34" width="96" height="30" fill="#c8e6c9" />
      <T x={200} y={54} s={12} a="middle">
        PARKOMETR 14
      </T>
      <rect x="160" y="74" width="80" height="80" fill="#fff" />
      <Qr x={166} y={80} c={sticker ? '#777' : '#111'} />
      <circle cx="170" cy="176" r="8" fill="#c62828" />
      <circle cx="200" cy="176" r="8" fill="#fbc02d" />
      <circle cx="230" cy="176" r="8" fill="#2e7d32" />
      {sticker && (
        <g transform="rotate(-4 200 112)">
          <rect x="150" y="70" width="104" height="94" fill="#fffde7" stroke="#bbb" />
          <path d="M156 76 h12 v9 q0 6 -6 8 q-6 -2 -6 -8 z" fill="#1f4e8c" />
          <T x={174} y={86} s={9} b>
            Zapłać szybciej!
          </T>
          <Qr x={170} y={92} c="#111" />
          <path d="M150 164 l14 -3 l-3 -11 z" fill="#cfd8dc" />
        </g>
      )}
    </>
  )
}

/** Kratki udające kod QR (nie da się go zeskanować). */
const Qr = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g transform={`translate(${x} ${y})`} fill={c}>
    {Array.from({ length: 121 }, (_, i) => i).map((i) => {
      const [r, k] = [Math.floor(i / 11), i % 11]
      const corner = (r < 3 && k < 3) || (r < 3 && k > 7) || (r > 7 && k < 3)
      return corner || ((r * 7919 + k * 104729 + r * k * 31) >> 2) % 7 < 3 ? <rect key={i} x={k * 6} y={r * 6} width="6" height="6" /> : null
    })}
  </g>
)

function Paragon({ full }: { full: boolean }) {
  const rows: [string, string][] = [
    ['4 x Dorsz z frytkami', '248,00'],
    ['4 x Surówka', '48,00'],
    ['6 x Lemoniada 0,4', '96,00'],
    ['2 x Zupa rybna', '38,00'],
    ['4 x Szarlotka', '56,00'],
  ]
  return (
    <>
      <rect width="400" height="250" fill="#a9825a" />
      <path d="M0 60 h400 M0 140 h400 M0 210 h400" stroke="#966f48" strokeWidth="3" />
      <g transform="translate(110 0)">
        {full ? (
          <>
            <rect y="6" width="180" height="240" fill="#fff" />
            <T x={90} y={26} b a="middle">
              SMAŻALNIA „MEWA”
            </T>
            <T x={90} y={40} s={9} a="middle">
              Jastrzębin, ul. Plażowa 3 · 12.08.2026
            </T>
            {rows.map(([n, v], i) => (
              <g key={n}>
                <T x={10} y={66 + i * 22} s={11}>
                  {n}
                </T>
                <T x={170} y={66 + i * 22} s={11} a="end">
                  {v}
                </T>
              </g>
            ))}
            <path d="M10 164 h160" stroke="#333" strokeDasharray="3 3" />
            <T x={10} y={190} s={16} b>
              SUMA PLN
            </T>
            <T x={170} y={190} s={16} b a="end">
              486,00
            </T>
            <T x={90} y={222} s={9} a="middle">
              Dziękujemy, zapraszamy ponownie!
            </T>
          </>
        ) : (
          <>
            {/* góra paragonu jest zagięta */}
            <path d="M0 70 h180 v180 h-180 z" fill="#fff" />
            <path d="M0 70 h180 l-8 26 h-164 z" fill="#d9d9d9" />
            <T x={10} y={126} s={11}>
              Dorsz z frytkami
            </T>
            <path d="M10 146 h160" stroke="#333" strokeDasharray="3 3" />
            <T x={10} y={178} s={15} b>
              SUMA PLN
            </T>
            <T x={170} y={178} s={15} b a="end">
              486,00
            </T>
            <T x={90} y={214} s={9} a="middle">
              Dziękujemy, zapraszamy ponownie!
            </T>
          </>
        )}
      </g>
    </>
  )
}

/** Fabryka z kominem; `cloud` = kolor obłoku, `sunny` = krótkie letnie cienie (zdjęcie z czerwca). */
function Fabryka({ cloud, sunny }: { cloud?: string; sunny: boolean }) {
  return (
    <>
      <rect width="400" height="250" fill={cloud === '#3b3b3b' ? '#9b9a94' : '#a9d0ee'} />
      <rect y="180" width="400" height="70" fill={cloud === '#3b3b3b' ? '#6f7d4e' : '#8fb35e'} />
      {cloud && <path d="M244 40 q-10 -34 30 -32 q14 -22 46 -8 q40 -6 40 24 q26 20 -8 34 q-50 14 -80 2 q-26 2 -28 -20 z" fill={cloud} />}
      <rect x="230" y="46" width="22" height="140" fill="#c9b8a4" />
      <path d="M230 60 h22 M230 84 h22" stroke="#b71c1c" strokeWidth="8" />
      <path d="M60 110 l40 -24 v24 l40 -24 v24 l40 -24 v24 h50 v76 h-170 z" fill="#8c8f94" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={74 + i * 38} y="130" width="22" height="18" fill="#dfe8ee" />
      ))}
      <rect x="282" y="140" width="80" height="46" fill="#a3a7ab" />
      <T x={150} y={176} s={11} c="#fff" a="middle">
        CHŁODNIA „WIERNA”
      </T>
      {/* drzewo z liśćmi i latarnia: cień latarni ma mniej więcej jej wysokość */}
      <rect x="34" y="150" width="7" height="42" fill="#6d4c41" />
      <circle cx="37" cy="138" r="22" fill={cloud === '#3b3b3b' ? '#4c6b35' : '#5b9a3c'} />
      <rect x="318" y="160" width="4" height="62" fill="#444" />
      {sunny && <path d="M320 222 l-64 10" stroke="#000" opacity="0.35" strokeWidth="5" />}
      {sunny && <path d="M37 192 l-30 8" stroke="#000" opacity="0.3" strokeWidth="12" />}
    </>
  )
}

/** Sala obrad: burmistrz przy mównicy. */
function Sesja({ jump }: { jump: boolean }) {
  return (
    <>
      <rect width="400" height="250" fill="#6d5644" />
      <rect x="20" y="20" width="110" height="70" fill="#1f4e8c" />
      <path d="M58 32 h34 v22 q0 14 -17 20 q-17 -6 -17 -20 z" fill="#f2d16b" />
      <Bust x={jump ? 236 : 220} y={104} hair="#9e9e9e" top="#263238" />
      <path d="M130 196 h200 v54 h-200 z" fill="#4e3a2c" />
      <T x={230} y={226} c="#f2d16b" a="middle" b>
        RADA MIASTA
      </T>
      {!jump && (
        <T x={14} y={240} s={10} c="#fff">
          XIX sesja · 28.05.2026
        </T>
      )}
    </>
  )
}

/** Studio kuchenne prezentera; w przeróbce dochodzi pasek z kwotą. */
function Prezenter({ hand, bar = true }: { hand: boolean; bar?: boolean }) {
  return (
    <>
      <rect width="400" height="250" fill="#f3e3c8" />
      <rect x="0" y="30" width="110" height="80" fill="#c98f5a" />
      <circle cx="40" cy="70" r="16" fill="#b0bec5" />
      <circle cx="80" cy="70" r="12" fill="#90a4ae" />
      <rect x="300" y="24" width="80" height="110" fill="#bfe0ef" stroke="#fff" strokeWidth="6" />
      <path d="M322 134 q-6 -30 12 -40 q18 10 12 40 z" fill="#5a9a45" />
      <Bust x={200} y={92} hair="#37474f" top="#b71c1c" />
      <path d="M176 200 l24 -46 l24 46" fill="#fff" />
      {hand && <circle cx="292" cy="170" r="14" fill="#e8b994" />}
      {bar ? (
        <>
          <rect y="206" width="400" height="44" fill="#1b5e20" />
          <T x={200} y={234} s={17} c="#fff" b a="middle">
            ZYSKAJ 8000 ZŁ MIESIĘCZNIE!
          </T>
        </>
      ) : (
        <>
          <rect y="206" width="400" height="44" fill="#d7ccc8" />
          <circle cx="90" cy="206" r="20" fill="#ff7043" />
          <rect x="280" y="190" width="70" height="16" rx="6" fill="#5d4037" />
        </>
      )}
    </>
  )
}

export const SCENES_3 = {
  parkometr: () => <Parkometr sticker />,
  'parkometr-2025': () => <Parkometr sticker={false} />,
  corka: () => (
    <>
      <rect width="400" height="250" fill="#9ccbe8" />
      <path d="M0 170 q100 -40 200 0 t200 0 v80 h-400 z" fill="#7aa95c" />
      <Bust hair="#a1662f" top="#f48fb1" long />
    </>
  ),
  rekruterka: () => (
    <>
      <rect width="400" height="250" fill="#dfe6ea" />
      <rect x="260" y="20" width="110" height="140" fill="#c3d0d8" />
      <Bust hair="#3e2723" top="#1a237e" long />
      <path d="M182 178 l18 26 l18 -26" fill="#fff" />
    </>
  ),
  doktor: () => (
    <>
      <rect width="400" height="250" fill="#e6f1f0" />
      <rect x="24" y="24" width="90" height="120" fill="#cfe0de" />
      <Bust hair="#bdbdbd" top="#fafafa" />
      <path d="M176 172 q-4 40 24 44 q28 -4 24 -44" stroke="#37474f" strokeWidth="4" fill="none" />
      <circle cx="200" cy="220" r="8" fill="#78909c" />
    </>
  ),
  pracownia: () => (
    <>
      <rect width="400" height="250" fill="#6e5140" />
      <rect x="10" y="20" width="120" height="8" fill="#4a3427" />
      {[20, 60, 100].map((x) => (
        <path key={x} d={`M${x} 28 v14 h24 v30 h-30 v-30 h6`} fill="#a5673f" />
      ))}
      <Bust x={250} hair="#eceff1" top="#8d6e63" skin="#e3b796" long />
      <rect y="206" width="400" height="44" fill="#3e2b20" />
      <path d="M60 206 v-34 h54 v34 z" fill="#b0713f" />
      <path d="M74 172 q14 -26 28 0" stroke="#7b4a26" strokeWidth="5" fill="none" />
    </>
  ),
  torebka: () => (
    <>
      <rect width="400" height="250" fill="#f7f4ef" />
      <path d="M110 110 h180 l16 110 h-212 z" fill="#a5673f" />
      <path d="M150 110 q50 -90 100 0" stroke="#7b4a26" strokeWidth="10" fill="none" />
      <path d="M110 110 h180 l6 40 h-192 z" fill="#8d5530" />
      <circle cx="200" cy="150" r="9" fill="#d4af37" />
    </>
  ),
  smartfon: () => (
    <>
      <rect width="400" height="250" fill="#fafafa" />
      {[130, 210].map((x, i) => (
        <g key={x}>
          <rect x={x} y="30" width="70" height="150" rx="12" fill={i ? '#37474f' : '#111'} />
          {i ? <circle cx={x + 20} cy="54" r="10" fill="#90a4ae" /> : <rect x={x + 5} y="38" width="60" height="134" rx="6" fill="#4fc3f7" />}
        </g>
      ))}
      <T x={200} y={220} s={16} b a="middle">
        Nova X9 128 GB
      </T>
    </>
  ),
  'widzet-opinie': () => (
    <>
      <rect width="400" height="250" fill="#fff" />
      <rect x="50" y="50" width="300" height="150" rx="10" fill="#f4fbf8" stroke="#b7ddd0" strokeWidth="3" />
      <T x={200} y={90} s={20} b a="middle">
        Trustpilot
      </T>
      <T x={200} y={130} s={34} c="#00a071" a="middle">
        ★★★★★
      </T>
      <T x={200} y={172} s={18} b a="middle">
        4,8 / 5 · Doskonale
      </T>
    </>
  ),
  'sklep-rowery': () => (
    <>
      <rect width="400" height="250" fill="#b7d4ea" />
      <rect x="40" y="50" width="320" height="150" fill="#d8c3a0" />
      <rect x="60" y="70" width="280" height="26" fill="#e65100" />
      <T x={200} y={89} s={15} c="#fff" b a="middle">
        ROWERY I CZĘŚCI „SZPRYCHA”
      </T>
      <rect x="70" y="110" width="150" height="80" fill="#9fb9c7" />
      <circle cx="110" cy="168" r="17" fill="none" stroke="#222" strokeWidth="4" />
      <circle cx="170" cy="168" r="17" fill="none" stroke="#222" strokeWidth="4" />
      <path d="M110 168 l20 -30 h26 l14 30 M130 138 l16 30" stroke="#c62828" strokeWidth="4" fill="none" />
      <rect x="250" y="110" width="60" height="90" fill="#6d4c41" />
      <rect y="200" width="400" height="50" fill="#7b7b7b" />
    </>
  ),
  prezenter: () => <Prezenter hand={false} />,
  'prezenter-kuchnia': () => <Prezenter hand={false} bar={false} />,
  'prezenter-gest': () => <Prezenter hand />,
  sluchawki: () => (
    <>
      <rect width="400" height="250" fill="#eef2f5" />
      <path d="M120 150 q0 -110 80 -110 q80 0 80 110" stroke="#263238" strokeWidth="16" fill="none" />
      <rect x="98" y="130" width="42" height="70" rx="18" fill="#37474f" />
      <rect x="260" y="130" width="42" height="70" rx="18" fill="#37474f" />
      <circle cx="340" cy="50" r="36" fill="#d32f2f" />
      <T x={340} y={57} s={20} c="#fff" b a="middle">
        -70%
      </T>
    </>
  ),
  'paragon-dol': () => <Paragon full={false} />,
  'paragon-pelny': () => <Paragon full />,
  glikostop: () => (
    <>
      <rect width="400" height="250" fill="#e8f5e9" />
      <rect x="50" y="60" width="90" height="160" rx="10" fill="#2e7d32" />
      <rect x="74" y="30" width="42" height="32" fill="#1b5e20" />
      <rect x="56" y="100" width="78" height="70" fill="#fff" />
      <T x={95} y={130} s={15} b a="middle" c="#1b5e20">
        GlikoStop
      </T>
      <T x={95} y={150} s={10} a="middle">
        krople 30 ml
      </T>
      <T x={168} y={80} s={18} b c="#b71c1c">
        CUKRZYCA ZNIKA
      </T>
      <T x={168} y={104} s={18} b c="#b71c1c">
        W 14 DNI!
      </T>
      <T x={168} y={140} s={13}>
        Poleca dr Edward Wolski
      </T>
      <T x={168} y={164} s={13}>
        ✓ zarejestrowany w GIS
      </T>
      <T x={168} y={200} s={13} b>
        Zostało tylko 7 sztuk!
      </T>
    </>
  ),
  'pasy-grafika': () => (
    <>
      <rect width="400" height="250" fill="#212121" />
      <T x={200} y={56} s={22} c="#fff" b a="middle">
        PASY NIE RATUJĄ ŻYCIA?
      </T>
      <circle cx="200" cy="138" r="56" fill="none" stroke="#555" strokeWidth="18" />
      <circle cx="200" cy="138" r="56" fill="none" stroke="#e53935" strokeWidth="18" strokeDasharray="211 352" transform="rotate(-90 200 138)" />
      <T x={200} y={148} s={28} c="#fff" b a="middle">
        60%
      </T>
      <T x={200} y={222} s={13} c="#fff" a="middle">
        zabitych kierowców w powiecie MIAŁO ZAPIĘTE PASY
      </T>
      <T x={200} y={242} s={9} c="#9e9e9e" a="middle">
        źródło: raport policji 2025
      </T>
    </>
  ),
  'lek-pudelko': () => (
    <>
      <rect width="400" height="250" fill="#d7ccc8" />
      <rect x="60" y="60" width="280" height="130" rx="4" fill="#fff" stroke="#b0bec5" />
      <rect x="60" y="60" width="280" height="34" fill="#1565c0" />
      <T x={76} y={84} s={18} c="#fff" b>
        Presolan 5 mg
      </T>
      <T x={76} y={118} s={12}>
        28 tabletek powlekanych
      </T>
      <T x={76} y={172} s={13} b>
        Nr serii: KD2614A
      </T>
      <T x={226} y={172} s={13}>
        EXP 08.2028
      </T>
    </>
  ),
  zorza: () => <Zorza file />,
  'kamera-miejska': () => <Zorza file={false} />,
  'sesja-przyciete': () => <Sesja jump />,
  'sesja-pelne': () => <Sesja jump={false} />,
  'wykres-bezrobocie': () => (
    <>
      <rect width="400" height="250" fill="#fff" />
      <T x={200} y={30} s={17} b a="middle" c="#b71c1c">
        Bezrobocie w Kamieńcu WYSTRZELIŁO!
      </T>
      <path d="M70 50 V210 H370" stroke="#555" strokeWidth="2" fill="none" />
      <T x={62} y={214} s={11} a="end">
        5,0%
      </T>
      <T x={62} y={70} s={11} a="end">
        5,5%
      </T>
      <rect x="120" y="182" width="70" height="28" fill="#90a4ae" />
      <rect x="250" y="70" width="70" height="140" fill="#d32f2f" />
      <T x={155} y={176} b a="middle">
        5,1%
      </T>
      <T x={285} y={64} b a="middle">
        5,5%
      </T>
      <T x={155} y={230} a="middle">
        2025
      </T>
      <T x={285} y={230} a="middle">
        2026
      </T>
    </>
  ),
  'pociag-czolgi': () => (
    <>
      <rect width="400" height="250" fill="#bcd9ea" />
      <path d="M0 130 q30 -50 60 -10 q30 -60 70 0 q40 -50 80 0 q30 -60 70 -5 q50 -50 120 5 v60 h-400 z" fill="#4f8a3a" />
      <rect y="180" width="400" height="70" fill="#9b9484" />
      <path d="M0 214 h400" stroke="#555" strokeWidth="4" />
      {[20, 155, 290].map((x) => (
        <g key={x}>
          <rect x={x} y="188" width="118" height="12" fill="#6d4c41" />
          <circle cx={x + 24} cy="206" r="8" fill="#333" />
          <circle cx={x + 94} cy="206" r="8" fill="#333" />
          <rect x={x + 14} y="168" width="88" height="20" rx="9" fill="#5a6340" />
          <rect x={x + 38} y="154" width="38" height="15" rx="4" fill="#6b744d" />
          <path d={`M${x + 72} 160 h40`} stroke="#5a6340" strokeWidth="5" />
        </g>
      ))}
      <rect x="150" y="96" width="110" height="24" fill="#1a3f7a" />
      <T x={205} y={113} s={12} c="#fff" b a="middle">
        BRZOZÓW GŁ.
      </T>
    </>
  ),
  stacja: () => (
    <>
      <rect width="400" height="250" fill="#a9cdea" />
      <rect x="40" y="70" width="320" height="110" fill="#c9b18a" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={60 + i * 60} y="100" width="28" height="40" fill="#54636e" />
      ))}
      <rect x="145" y="78" width="110" height="20" fill="#1a3f7a" />
      <T x={200} y={93} s={12} c="#fff" b a="middle">
        BRZOZÓW GŁ.
      </T>
      <rect y="180" width="400" height="70" fill="#9b9484" />
      <path d="M0 210 h400 M0 228 h400" stroke="#555" strokeWidth="4" />
    </>
  ),
  nalot: () => (
    <>
      <rect width="400" height="250" fill="#0b1320" />
      <path d="M0 190 h40 v-40 h30 v20 h40 v-60 h34 v70 h50 v-36 h40 v46 h50 v-70 h30 v50 h46 v-30 h40 v100 h-400 z" fill="#05080f" />
      {[60, 130, 210, 290].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${40 + i * 8} l70 60`} stroke="#ffb74d" strokeWidth="3" />
          <circle cx={x + 70} cy={100 + i * 8} r="7" fill="#fff3e0" />
        </g>
      ))}
      <circle cx="250" cy="170" r="34" fill="#ff7043" opacity="0.7" />
      <circle cx="250" cy="172" r="16" fill="#ffe0b2" />
      {/* resztka interfejsu gry, ucięta przy kadrowaniu */}
      <path d="M352 224 h48 v26 h-48 z" fill="#1c2b1c" opacity="0.85" />
      <T x={358} y={243} s={15} c="#8bc34a" b>
        30/1
      </T>
    </>
  ),
  'wydruk-glosowanie': () => (
    <>
      <rect width="400" height="250" fill="#9e9e9e" />
      <g transform="rotate(-2 200 125)">
        <rect x="70" y="14" width="260" height="224" fill="#fff" />
        <T x={86} y={42} b>
          Głosowanie nr 61
        </T>
        <T x={86} y={62} s={10}>
          Druk nr 1184: poprawka nr 7
        </T>
        <path d="M86 74 h228" stroke="#bbb" />
        <T x={86} y={104} s={13}>
          Poseł Marek Dolny
        </T>
        <T x={300} y={104} s={16} b c="#2e7d32" a="end">
          ZA
        </T>
        {[130, 146, 162, 178, 194].map((y) => (
          <rect key={y} x="86" y={y} width={y % 32 ? 200 : 160} height="5" fill="#cfcfcf" />
        ))}
      </g>
    </>
  ),
  'posel-strazacy': () => (
    <>
      <rect width="400" height="250" fill="#b7c9d6" />
      <rect x="20" y="70" width="200" height="110" fill="#c62828" />
      <rect x="150" y="84" width="56" height="40" fill="#cfe5f2" />
      <circle cx="70" cy="184" r="20" fill="#222" />
      <circle cx="180" cy="184" r="20" fill="#222" />
      <Bust x={290} y={96} k={0.9} top="#1a237e" hair="#6d4c41" />
      <Bust x={120} y={120} k={0.7} top="#424242" hair="#fdd835" />
    </>
  ),
  'kon-z-chleba': () => (
    <>
      <rect width="400" height="250" fill="#e9d9bf" />
      <rect x="20" y="16" width="170" height="34" fill="#6d4c41" />
      <T x={105} y={39} s={17} c="#ffe0b2" b a="middle">
        PIEKRNAIЯ ŻŁEB
      </T>
      {/* koń z chleba */}
      <path d="M40 210 v-56 q0 -30 50 -30 h60 l18 -46 q10 -22 32 -10 l14 24 q-4 12 -20 8 l-8 40 q0 20 -10 26 v44 h-18 v-38 h-76 v38 h-18 v-50 z" fill="#c98a3f" stroke="#8f5b22" strokeWidth="4" />
      <path d="M60 140 l12 12 M90 134 l12 14 M122 134 l12 14 M156 104 l12 8" stroke="#f0c987" strokeWidth="5" />
      <Bust x={300} y={96} hair="#f5f5f5" top="#fff" skin="#e0b08f" />
      {/* dłoń na koniu: sześć palców */}
      <ellipse cx="214" cy="172" rx="20" ry="13" fill="#e0b08f" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${198 + i * 1.5} ${163 + i * 4} l-${20 - Math.abs(i - 2.5) * 2} ${-8 + i * 4}`} stroke="#e0b08f" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M232 176 q30 10 40 0" stroke="#fff" strokeWidth="18" fill="none" />
    </>
  ),
  dym: () => <Fabryka cloud="#3b3b3b" sunny />,
  'dym-oryginal': () => <Fabryka cloud="#f1f1f1" sunny />,
  fabryka: () => <Fabryka sunny={false} />,
  niebo: () => (
    <>
      <rect width="400" height="250" fill="#79b8ea" />
      <circle cx="320" cy="60" r="28" fill="#fff59d" />
      <path d="M0 200 h70 v-40 h50 v40 h60 v-60 h50 v60 h80 v-30 h50 v30 h40 v50 h-400 z" fill="#8a8f94" />
      <T x={12} y={240} s={11} c="#fff">
        17.12.2026 11:58
      </T>
    </>
  ),
} satisfies Partial<Record<ArtId, () => ReactElement>>

/** Zorza nad mostem: zdjęcie z aparatu (`file`) albo kadr z kamery miejskiej z datą. */
function Zorza({ file }: { file: boolean }) {
  return (
    <>
      <rect width="400" height="250" fill="#101b3a" />
      <path d="M0 120 q60 -90 120 -30 q60 60 130 -10 q70 -60 150 10 v90 h-400 z" fill="#3ddc97" opacity={file ? 0.6 : 0.4} />
      <path d="M0 70 q80 -60 160 0 q100 60 240 -30 v110 q-120 -40 -220 -10 q-90 20 -180 -10 z" fill="#e05297" opacity={file ? 0.55 : 0.35} />
      {[30, 90, 170, 240, 330, 380].map((x, i) => (
        <circle key={x} cx={x} cy={16 + ((i * 23) % 50)} r="1.5" fill="#fff" />
      ))}
      <path d="M0 180 h400 v70 h-400 z" fill="#0a1226" />
      <path d="M20 184 q60 -44 120 0 q60 -44 120 0 q60 -44 120 0" stroke="#5b6785" strokeWidth="9" fill="none" />
      <path d="M0 170 h400" stroke="#5b6785" strokeWidth="8" />
      {!file && (
        <>
          <rect width="400" height="20" fill="#000" opacity="0.7" />
          <T x={8} y={14} s={11} c="#fff">
            KAMERA 03 · MOST KAMIENNY · 16.12.2026 22:40
          </T>
        </>
      )}
    </>
  )
}
