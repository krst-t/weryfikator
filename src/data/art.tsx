import type { ReactElement } from 'react'
import type { ArtId } from '../game/types'
import { ART_ANCHORS } from './artAnchors'
import { SCENES_3 } from './artMore'
import { ART_SIZE } from './artSize'

type ArtProps = {
  id: ArtId
  alt: string
  /** tylko ten fragment rysunku (x, y, szer., wys.), np. w wycinku ekranu */
  box?: readonly [number, number, number, number]
}

/** Ilustracje do zgłoszeń, rysowane w SVG (bez zdjęć prawdziwych osób i miejsc). */
export function Art({ id, alt, box }: ArtProps) {
  const Scene = SCENES[id]
  return (
    <svg
      viewBox={box ? box.join(' ') : `0 0 ${ART_SIZE.w} ${ART_SIZE.h}`}
      role="img"
      aria-label={alt}
      preserveAspectRatio={box ? 'xMidYMid meet' : 'xMidYMid slice'}
      // Narzędzie Wycinanie rozpoznaje po tym, który rysunek wycięto
      data-art={box ? undefined : id}
    >
      <Scene />
      {/* niewidoczne kotwice obszarów (tylko w pełnym widoku, nie w przyciętym wycinku) */}
      {!box &&
        ART_ANCHORS[id]?.map((a) => (
          <rect key={a.anchor} data-anchor={a.anchor} x={a.box[0]} y={a.box[1]} width={a.box[2]} height={a.box[3]} fill="none" pointerEvents="none" />
        ))}
    </svg>
  )
}

const SCENES: Record<ArtId, () => ReactElement> = {
  ...SCENES_3,
  flood: () => <Street wet />,
  rynkowa: () => <Street wet={false} />,
  rynek: () => <Rynek walls="#d9c7a5" tower="#cdb894" />,
  // wizualizacja z żartu na prima aprilis (sprawa „Ratusz zostanie różowy”)
  'ratusz-rozowy': () => <Rynek walls="#f4a7c6" tower="#ee8fb6" />,
  // rozmazane zdjęcie z telefonu: duży kot na skraju lasu (sprawa „Puma pod miastem”)
  puma: () => (
    <>
      <defs>
        <filter id="art-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="art-blur-strong" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <rect width="400" height="250" fill="#c9cfc4" />
      <g filter="url(#art-blur)">
        <rect y="150" width="400" height="100" fill="#8d9a6a" />
        <path d="M0 150 q40 -90 80 -10 q30 -70 70 -5 q40 -90 80 0 q30 -60 70 -5 q40 -80 100 5 v10 h-400 z" fill="#3f5233" />
        <path d="M0 160 q60 -20 120 0 t140 0 t140 0" stroke="#6c7a4a" strokeWidth="10" fill="none" />
        <rect x="60" y="80" width="10" height="80" fill="#4d3b2a" />
        <rect x="320" y="70" width="12" height="90" fill="#4d3b2a" />
      </g>
      {/* zwierzę: kilkadziesiąt pikseli, bez szczegółów */}
      <g filter="url(#art-blur-strong)">
        <ellipse cx="236" cy="168" rx="13" ry="5" fill="#a88a5e" />
        <circle cx="224" cy="164" r="4" fill="#a88a5e" />
        <path d="M249 168 q8 2 10 -4" stroke="#a88a5e" strokeWidth="2.5" fill="none" />
        <path d="M228 172 v6 M244 172 v6" stroke="#8f7450" strokeWidth="2" />
      </g>
      <rect width="400" height="250" fill="#fff" opacity="0.08" />
    </>
  ),
  // plakat z apelem o zaginionej (rysunek, nie zdjęcie prawdziwej osoby)
  apel: () => (
    <>
      <rect width="400" height="250" fill="#fff8e1" />
      <rect x="0" y="0" width="400" height="44" fill="#c62828" />
      <text x="200" y="31" fill="#fff" fontSize="24" fontWeight="800" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        ZAGINĘŁA!
      </text>
      <rect x="22" y="60" width="120" height="150" fill="#cfd8dc" />
      <circle cx="82" cy="115" r="30" fill="#90a4ae" />
      <path d="M38 210 q44 -70 88 0 z" fill="#90a4ae" />
      <text fill="#222" fontFamily="Segoe UI, sans-serif">
        <tspan x="160" y="80" fontSize="18" fontWeight="700">Zuzanna Malec, 15 lat</tspan>
        <tspan x="160" y="106" fontSize="13">Wyszła z domu i nie wróciła.</tspan>
        <tspan x="160" y="126" fontSize="13">Wzrost ok. 160 cm, długie</tspan>
        <tspan x="160" y="144" fontSize="13">ciemne włosy, zielona kurtka.</tspan>
        <tspan x="160" y="176" fontSize="14" fontWeight="700">Każda informacja: 123 456 789</tspan>
      </text>
      <text x="200" y="234" fill="#c62828" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        UDOSTĘPNIJ! Każda minuta się liczy!
      </text>
    </>
  ),
  // dzik w galerii handlowej: zdjęcie ze zgłoszenia, drugie zdjęcie z innej strony i zdjęcie galerii w Mapach
  'dzik-galeria': () => <Galeria boar />,
  'dzik-galeria-2': () => <Galeria boar flip />,
  galeria: () => <Galeria boar={false} />,
  // biały bus pod szkołą: dostawca stołówki z logo na drzwiach (sprawa „Biały bus”)
  'bus-szkola': () => (
    <>
      <rect width="400" height="250" fill="#cfe0ee" />
      <rect x="0" y="40" width="400" height="120" fill="#e8d9b5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={20 + i * 78} y="60" width="44" height="40" fill="#5d7488" />
      ))}
      <rect x="160" y="112" width="80" height="48" fill="#7a5c3e" />
      <text x="200" y="54" fill="#5a4a2a" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        SZKOŁA PODSTAWOWA NR 2
      </text>
      <rect x="0" y="160" width="400" height="90" fill="#8a8a8a" />
      <rect x="0" y="160" width="400" height="10" fill="#b7b2a8" />
      {/* bus */}
      <path d="M70 150 h180 q30 0 40 30 v40 h-220 z" fill="#f5f5f5" stroke="#999" strokeWidth="2" />
      <path d="M250 154 q22 2 32 26 h-32 z" fill="#a9c4d6" />
      <rect x="90" y="160" width="60" height="22" fill="#a9c4d6" />
      <rect x="170" y="172" width="58" height="36" fill="none" stroke="#bbb" strokeWidth="2" />
      <circle cx="199" cy="186" r="9" fill="#e67e22" />
      <text x="199" y="204" fill="#d35400" fontSize="7" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        Smaczna Stołówka
      </text>
      <circle cx="110" cy="222" r="14" fill="#222" />
      <circle cx="250" cy="222" r="14" fill="#222" />
    </>
  ),
  // wizualizacja apartamentowca z innego miasta (sprawa „Kino Wisła”)
  apartamentowiec: () => (
    <>
      <rect width="400" height="250" fill="#bcd7ef" />
      <rect x="90" y="30" width="220" height="190" fill="#eceff1" />
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={104 + c * 42} y={42 + r * 28} width="30" height="18" fill="#78909c" />),
      )}
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <rect key={r} x="90" y={60 + r * 28} width="220" height="3" fill="#b0bec5" />
      ))}
      <rect x="0" y="220" width="400" height="30" fill="#9ccc65" />
      <circle cx="50" cy="200" r="26" fill="#66bb6a" />
      <circle cx="350" cy="196" r="30" fill="#66bb6a" />
      <text x="200" y="20" fill="#37474f" fontSize="11" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        wizualizacja
      </text>
    </>
  ),
  // ewakuacja z innego miasta, 2019 (sprawa „Bomba na budowie”)
  ewakuacja: () => (
    <>
      <rect width="400" height="250" fill="#b0bec5" />
      <rect x="0" y="50" width="160" height="140" fill="#a1887f" />
      <rect x="250" y="70" width="150" height="120" fill="#bcaaa4" />
      <path d="M180 190 l30 -80 l30 80 z" fill="#ffb300" />
      <rect x="196" y="120" width="28" height="10" fill="#6d4c41" />
      <rect x="0" y="190" width="400" height="60" fill="#757575" />
      <path d="M0 175 h400" stroke="#d50000" strokeWidth="5" strokeDasharray="22 14" />
      <path d="M0 175 h400" stroke="#fff" strokeWidth="5" strokeDasharray="14 22" strokeDashoffset="-22" />
      {[40, 90, 300, 345].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy="198" r="7" fill="#5d4037" />
          <rect x={x - 7} y="205" width="14" height="28" fill={i % 2 ? '#1565c0' : '#2e7d32'} />
        </g>
      ))}
      <rect x="120" y="200" width="60" height="30" fill="#fff" stroke="#1a237e" strokeWidth="2" />
      <text x="150" y="219" fill="#1a237e" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        POLICJA
      </text>
    </>
  ),
  // Street View ul. Torowej z sierpnia 2025: pusty plac, budowy jeszcze nie ma
  torowa: () => (
    <>
      <rect width="400" height="250" fill="#a5cbe8" />
      <rect x="0" y="80" width="120" height="110" fill="#c9a77c" />
      <rect x="300" y="90" width="100" height="100" fill="#b0bec5" />
      <rect x="120" y="150" width="180" height="40" fill="#9e9d6a" />
      <path d="M120 150 h180" stroke="#7a7a5a" strokeWidth="2" />
      {[130, 160, 190, 220, 250, 280].map((x) => (
        <rect key={x} x={x} y="140" width="3" height="50" fill="#666" />
      ))}
      <path d="M130 145 h153 M130 165 h153" stroke="#888" strokeWidth="1.5" />
      <rect x="0" y="190" width="400" height="60" fill="#5e5e5e" />
      <path d="M20 222 h50 M120 222 h50 M220 222 h50 M320 222 h50" stroke="#e8e8e8" strokeWidth="3" />
      <rect x="196" y="120" width="70" height="20" fill="#fff" stroke="#999" />
      <text x="231" y="134" fill="#555" fontSize="8" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        DZIAŁKA NA SPRZEDAŻ
      </text>
    </>
  ),
  // ulotka programu dopłat do wymiany pieca (sprawa „8000 zł do pieca”)
  'ulotka-piec': () => (
    <>
      <rect width="400" height="250" fill="#f1f8e9" />
      <rect width="400" height="50" fill="#2e7d32" />
      <text x="200" y="32" fill="#fff" fontSize="19" fontWeight="800" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        WYMIEŃ PIEC – DOSTAŃ DO 8000 ZŁ!
      </text>
      <text fill="#1b5e20" fontFamily="Segoe UI, sans-serif">
        <tspan x="24" y="84" fontSize="14" fontWeight="700">Miasto Kamieniec Nadrzeczny dopłaca</tspan>
        <tspan x="24" y="104" fontSize="14" fontWeight="700">do wymiany starego pieca na ekologiczny.</tspan>
        <tspan x="24" y="132" fontSize="12">✓ dla właścicieli domów i mieszkań</tspan>
        <tspan x="24" y="150" fontSize="12">✓ wnioski do 31 marca 2027</tspan>
        <tspan x="24" y="168" fontSize="12">✓ wniosek w urzędzie albo przez ePUAP</tspan>
      </text>
      <rect x="20" y="186" width="360" height="44" rx="6" fill="#fff" stroke="#2e7d32" strokeWidth="2" />
      <text x="200" y="213" fill="#1b5e20" fontSize="14" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        Szczegóły: www.kamieniec.gov.pl/piec
      </text>
    </>
  ),
  // grafika fałszywego konkursu „Koszyk Polska”; niebieski znaczek jest namalowany na obrazku (sprawa 16)
  'koszyk-konkurs': () => (
    <>
      <rect width="400" height="250" fill="#fff3e0" />
      <circle cx="70" cy="70" r="44" fill="#e65100" />
      <text x="70" y="78" fill="#fff" fontSize="22" fontWeight="800" textAnchor="middle" fontFamily="Segoe UI, sans-serif">KP</text>
      <text x="130" y="62" fill="#3e2723" fontSize="20" fontWeight="800" fontFamily="Segoe UI, sans-serif">Koszyk Polska</text>
      <circle cx="292" cy="55" r="11" fill="#1d9bf0" />
      <path d="M286 55 l4 4 l8 -8" stroke="#fff" strokeWidth="3" fill="none" />
      <text x="130" y="86" fill="#6d4c41" fontSize="12" fontFamily="Segoe UI, sans-serif">Oficjalny profil sieci sklepów</text>
      <rect x="24" y="126" width="352" height="96" rx="10" fill="#e65100" />
      <text fill="#fff" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        <tspan x="200" y="160" fontSize="22" fontWeight="800">ROZDAJEMY 50 BONÓW</tspan>
        <tspan x="200" y="188" fontSize="22" fontWeight="800">PO 1000 ZŁ!!</tspan>
        <tspan x="200" y="210" fontSize="12">Udostępnij i napisz w komentarzu „CHCE”</tspan>
      </text>
    </>
  ),
  // rysunek do zbiórki (nie przedstawia prawdziwego dziecka) (sprawa 17)
  zbiorka: () => (
    <>
      <rect width="400" height="250" fill="#e3f2fd" />
      <rect x="40" y="150" width="320" height="60" rx="8" fill="#fff" stroke="#90caf9" strokeWidth="3" />
      <rect x="40" y="120" width="70" height="40" rx="10" fill="#fff" stroke="#90caf9" strokeWidth="3" />
      <circle cx="80" cy="128" r="22" fill="#ffccbc" />
      <path d="M58 120 q22 -24 44 0" fill="#8d6e63" />
      <rect x="100" y="140" width="220" height="30" rx="10" fill="#bbdefb" />
      <rect x="320" y="40" width="6" height="120" fill="#b0bec5" />
      <rect x="300" y="40" width="40" height="54" rx="6" fill="#e1f5fe" stroke="#90a4ae" />
      <path d="M320 94 q-60 30 -150 50" stroke="#90a4ae" strokeWidth="2" fill="none" />
      <text x="200" y="236" fill="#0d47a1" fontSize="14" fontWeight="700" textAnchor="middle" fontFamily="Segoe UI, sans-serif">Pomóż Kubusiowi! Zostało 4 dni!</text>
    </>
  ),
  // nieczytelne zdjęcie „dokumentu medycznego” (sprawa 17)
  'dokument-medyczny': () => (
    <>
      <defs>
        <filter id="art-blur-doc"><feGaussianBlur stdDeviation="2.4" /></filter>
      </defs>
      <rect width="400" height="250" fill="#8d8d8d" />
      <g transform="rotate(-8 200 125)" filter="url(#art-blur-doc)">
        <rect x="90" y="20" width="220" height="210" fill="#fafafa" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <rect key={i} x="110" y={48 + i * 17} width={i % 3 ? 170 : 120} height="6" fill="#9e9e9e" />
        ))}
        <rect x="110" y="30" width="90" height="10" fill="#616161" />
      </g>
    </>
  ),
  // „kawalerka” z ogłoszenia: zdjęcie pokoju hotelowego (sprawa 20)
  kawalerka: () => (
    <>
      <rect width="400" height="250" fill="#f5efe6" />
      <rect x="250" y="30" width="120" height="110" fill="#bde0fe" stroke="#fff" strokeWidth="8" />
      <path d="M250 85 h120 M310 30 v110" stroke="#fff" strokeWidth="4" />
      <rect x="20" y="150" width="200" height="60" rx="6" fill="#fff" />
      <rect x="20" y="130" width="200" height="30" rx="6" fill="#d7ccc8" />
      <rect x="40" y="138" width="50" height="18" rx="6" fill="#fff" />
      <rect x="150" y="138" width="50" height="18" rx="6" fill="#fff" />
      <rect x="0" y="210" width="400" height="40" fill="#c8a97e" />
      <rect x="250" y="160" width="100" height="50" fill="#8d6e63" />
      <circle cx="300" cy="150" r="10" fill="#fff59d" />
      <path d="M300 160 v6" stroke="#5d4037" strokeWidth="3" />
      <rect x="30" y="40" width="80" height="60" fill="#90a4ae" stroke="#5d4037" strokeWidth="4" />
    </>
  ),
  // Street View: hala magazynowa pod adresem z ogłoszenia (sprawa 20)
  'hala-magazyn': () => (
    <>
      <rect width="400" height="250" fill="#a7c7e7" />
      <path d="M30 90 l170 -40 l170 40 v110 h-340 z" fill="#b0b7bd" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${50 + i * 40} 90 v110`} stroke="#9aa1a7" strokeWidth="3" />
      ))}
      <rect x="150" y="130" width="100" height="70" fill="#707a82" />
      <path d="M150 140 h100 M150 152 h100 M150 164 h100 M150 176 h100 M150 188 h100" stroke="#5f686f" strokeWidth="2" />
      <rect x="60" y="110" width="60" height="18" fill="#fff" />
      <text x="90" y="123" fill="#444" fontSize="9" textAnchor="middle" fontFamily="Segoe UI, sans-serif">MAGAZYN</text>
      <rect x="0" y="200" width="400" height="50" fill="#5e5e5e" />
      <path d="M20 228 h50 M120 228 h50 M220 228 h50 M320 228 h50" stroke="#e8e8e8" strokeWidth="3" />
    </>
  ),
  // skan dowodu osobistego od „właściciela” (sprawa 20); dane nieczytelne
  'dowod-skan': () => (
    <>
      <defs>
        <filter id="art-blur-id"><feGaussianBlur stdDeviation="1.6" /></filter>
      </defs>
      <rect width="400" height="250" fill="#dcdcdc" />
      <g filter="url(#art-blur-id)">
        <rect x="60" y="40" width="280" height="170" rx="12" fill="#f3e5f5" stroke="#ce93d8" strokeWidth="2" />
        <rect x="80" y="70" width="80" height="100" fill="#b0bec5" />
        <circle cx="120" cy="105" r="22" fill="#78909c" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x="180" y={78 + i * 20} width={i % 2 ? 110 : 140} height="7" fill="#9e9e9e" />
        ))}
      </g>
      <text x="200" y="30" fill="#555" fontSize="11" textAnchor="middle" fontFamily="Segoe UI, sans-serif">skan_dowodu.jpg</text>
    </>
  ),
  // martwe ptaki na ulicy, maszt w tle (sprawa 26)
  'ptaki-maszt': () => (
    <>
      <rect width="400" height="250" fill="#cfd8dc" />
      <rect x="290" y="20" width="10" height="150" fill="#78909c" />
      <path d="M280 40 h30 M282 60 h26" stroke="#78909c" strokeWidth="4" />
      <rect x="276" y="32" width="8" height="18" fill="#90a4ae" />
      <rect x="306" y="32" width="8" height="18" fill="#90a4ae" />
      <rect x="0" y="120" width="140" height="70" fill="#a1887f" />
      <rect x="0" y="170" width="400" height="80" fill="#9e9e9e" />
      {[[60, 200], [120, 215], [180, 205], [230, 225], [300, 210], [90, 232], [340, 230], [160, 236]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${i * 40} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="9" ry="5" fill="#263238" />
          <circle cx={x + 8} cy={y - 2} r="3" fill="#263238" />
        </g>
      ))}
    </>
  ),
  // grafika o „dwudniowych” wyborach z emblematem komisji (sprawa 34); partia zmyślona
  'grafika-wybory': () => (
    <>
      <rect width="400" height="250" fill="#ffffff" />
      <rect width="400" height="8" fill="#d32f2f" />
      <circle cx="46" cy="52" r="26" fill="none" stroke="#b71c1c" strokeWidth="3" />
      <path d="M34 52 l8 8 l16 -18" stroke="#b71c1c" strokeWidth="4" fill="none" />
      <text x="84" y="46" fill="#b71c1c" fontSize="13" fontWeight="700" fontFamily="Segoe UI, sans-serif">Państwowa Komisja Wyborcza</text>
      <text x="84" y="64" fill="#777" fontSize="10" fontFamily="Segoe UI, sans-serif">KOMUNIKAT</text>
      <text fill="#222" fontFamily="Segoe UI, sans-serif">
        <tspan x="24" y="114" fontSize="16" fontWeight="700">Wybory do Sejmu 2027: zmiana zasad</tspan>
        <tspan x="24" y="144" fontSize="13">Z powodu wysokiej frekwencji wyborcy</tspan>
        <tspan x="24" y="162" fontSize="13">Wspólnego Kierunku głosują w poniedziałek,</tspan>
        <tspan x="24" y="180" fontSize="13">dzień po pozostałych wyborcach.</tspan>
      </text>
      <rect y="242" width="400" height="8" fill="#d32f2f" />
    </>
  ),
  // grafika „matura z matematyki znika” (sprawa 38)
  'grafika-matura': () => (
    <>
      <rect width="400" height="250" fill="#1a237e" />
      <text fill="#fff" textAnchor="middle" fontFamily="Segoe UI, sans-serif">
        <tspan x="200" y="62" fontSize="16" fontWeight="700">OFICJALNIE!</tspan>
        <tspan x="200" y="108" fontSize="26" fontWeight="800">MATEMATYKA</tspan>
        <tspan x="200" y="142" fontSize="26" fontWeight="800">JUŻ NIEOBOWIĄZKOWA</tspan>
        <tspan x="200" y="182" fontSize="14">od matury 2027 🎉</tspan>
      </text>
      <text x="200" y="230" fill="#9fa8da" fontSize="10" textAnchor="middle" fontFamily="Segoe UI, sans-serif">udostępnij klasie</text>
    </>
  ),
  // klatka z kamery samochodowej: błysk nad lasem, data i godzina w rogu (sprawa 52)
  bolid: () => (
    <>
      <defs>
        <radialGradient id="art-flash">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#e1f5fe" />
          <stop offset="1" stopColor="#0d1b2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill="#0d1b2a" />
      <circle cx="250" cy="70" r="90" fill="url(#art-flash)" />
      <path d="M150 20 L250 70" stroke="#e1f5fe" strokeWidth="3" opacity="0.8" />
      <path d="M0 170 q30 -40 60 -10 q30 -50 70 -5 q40 -60 80 0 q30 -40 70 -5 q40 -50 120 5 v100 h-400 z" fill="#061016" />
      <rect y="200" width="400" height="50" fill="#1b1b1b" />
      <path d="M200 250 L190 200 M210 250 L215 200" stroke="#f5f5f5" strokeWidth="2" />
      <rect x="8" y="8" width="164" height="18" fill="#000" opacity="0.6" />
      <text x="14" y="21" fill="#ffeb3b" fontSize="11" fontFamily="Consolas, monospace">17.12.2026 01:42:13</text>
      <text x="320" y="21" fill="#ffeb3b" fontSize="11" fontFamily="Consolas, monospace">58 km/h</text>
    </>
  ),
  // „meteoryt znaleziony w polu”: zwykły kamień ozdobny (sprawa 52)
  kamien: () => (
    <>
      <rect width="400" height="250" fill="#8d6e63" />
      <path d="M0 120 q100 -10 200 0 t200 0 v130 h-400 z" fill="#6d4c41" />
      <path d="M140 170 q10 -60 70 -60 q60 0 60 50 q0 40 -70 40 q-60 0 -60 -30 z" fill="#37474f" />
      <path d="M170 140 q20 -10 40 0 M200 170 q20 -6 40 4" stroke="#546e7a" strokeWidth="3" fill="none" />
      <ellipse cx="300" cy="196" rx="30" ry="8" fill="#5d4037" />
      <rect x="290" y="150" width="20" height="46" fill="#ffcc80" />
      <text x="300" y="176" fill="#5d4037" fontSize="9" textAnchor="middle" fontFamily="Segoe UI, sans-serif">5 cm</text>
    </>
  ),
  // zrzut ekranu z dziennika elektronicznego (sprawa „Jutro nie ma lekcji”)
  'zrzut-dziennik': () => (
    <>
      <rect width="400" height="250" fill="#f4f6f9" />
      <rect width="400" height="34" fill="#2f5d8c" />
      <text x="14" y="22" fill="#fff" fontSize="14" fontWeight="700" fontFamily="Segoe UI, sans-serif">
        Dziennik elektroniczny
      </text>
      <text x="300" y="22" fill="#cfe0f2" fontSize="11" fontFamily="Segoe UI, sans-serif">
        Wiadomości (1)
      </text>
      <rect x="14" y="48" width="372" height="186" rx="6" fill="#fff" stroke="#d6dde6" />
      <text x="28" y="72" fill="#333" fontSize="12" fontWeight="700" fontFamily="Segoe UI, sans-serif">
        Od: Dyrekcja ZST w Kamieńcu Nadrzecznym
      </text>
      <text x="28" y="90" fill="#777" fontSize="11" fontFamily="Segoe UI, sans-serif">
        17.12.2026, 7:42 · do: wszyscy uczniowie i rodzice
      </text>
      <path d="M28 100 h344" stroke="#e5e9ef" />
      <text x="28" y="124" fill="#b3261e" fontSize="13" fontWeight="700" fontFamily="Segoe UI, sans-serif">
        Piątek 18.12.2026: zajęcia odwołane
      </text>
      <text fill="#333" fontSize="12" fontFamily="Segoe UI, sans-serif">
        <tspan x="28" y="148">Z powodu awarii ogrzewania w budynku szkoły</tspan>
        <tspan x="28" y="166">w piątek nie odbędą się żadne zajęcia.</tspan>
        <tspan x="28" y="184">Uczniowie wracają do szkoły w poniedziałek.</tspan>
      </text>
      <text x="28" y="214" fill="#555" fontSize="11" fontStyle="italic" fontFamily="Segoe UI, sans-serif">
        Dyrektor szkoły
      </text>
    </>
  ),
  // zrzut ekranu „artykułu” udającego Kamieniec24 (sprawa „Burmistrz aresztowany”); podpis inną czcionką
  'zrzut-artykul': () => (
    <>
      <rect width="400" height="250" fill="#fff" />
      <rect width="400" height="16" fill="#e8e8e8" />
      <text x="8" y="12" fill="#555" fontSize="9" fontFamily="Segoe UI, sans-serif">
        kamieniec24.pl/2026/12/17/burmistrz-zatrzymany
      </text>
      <rect y="16" width="400" height="34" fill="#c0392b" />
      <text x="14" y="40" fill="#fff" fontSize="17" fontWeight="700" fontFamily="Georgia, serif">
        Kamieniec24
      </text>
      <text x="14" y="70" fill="#777" fontSize="10" fontFamily="Georgia, serif">
        Wiadomości · 17 grudnia 2026, 06:58
      </text>
      <text fill="#111" fontSize="17" fontWeight="700" fontFamily="Georgia, serif">
        <tspan x="14" y="94">Burmistrz Kamieńca zatrzymany.</tspan>
        <tspan x="14" y="116">Funkcjonariusze weszli do ratusza o świcie</tspan>
      </text>
      <rect x="14" y="128" width="130" height="86" fill="#9aa5ad" />
      <rect x="40" y="150" width="78" height="64" fill="#d9c7a5" />
      <path d="M40 150 l39 -16 l39 16 z" fill="#7d4f3a" />
      <text fill="#333" fontSize="11" fontFamily="Georgia, serif">
        <tspan x="156" y="142">Według naszych informacji burmistrz</tspan>
        <tspan x="156" y="158">Adam Lis został zatrzymany w swoim</tspan>
        <tspan x="156" y="174">gabinecie. Urząd nie odpowiada na</tspan>
        <tspan x="156" y="190">pytania dziennikarzy.</tspan>
      </text>
      <text x="156" y="214" fill="#444" fontSize="12" fontFamily="'Comic Sans MS', 'Trebuchet MS', sans-serif">
        Tekst: Tomasz Ryba
      </text>
      <text x="14" y="238" fill="#aaa" fontSize="9" fontFamily="Segoe UI, sans-serif">
        Udostępnij · Komentarze (0)
      </text>
    </>
  ),
  // zrzut ekranu wpisu z konta udającego urząd (sprawa „Zakaz grillowania”); bez opisu konta
  'zrzut-wpis': () => (
    <>
      <rect width="400" height="250" fill="#fff" />
      {/* herb: tarcza z mostem */}
      <path d="M18 18 h40 v26 q0 18 -20 26 q-20 -8 -20 -26 z" fill="#1f4e8c" />
      <path d="M24 46 q14 -14 28 0" stroke="#f2d16b" strokeWidth="4" fill="none" />
      <path d="M22 52 h32" stroke="#9cc6ec" strokeWidth="3" />
      <text x="70" y="34" fill="#0f1419" fontSize="14" fontWeight="700" fontFamily="Segoe UI, sans-serif">
        Urząd Miasta Kamieniec
      </text>
      <text x="70" y="52" fill="#536471" fontSize="12" fontFamily="Segoe UI, sans-serif">
        @UM_Kamieniec_ · 15 godz.
      </text>
      <text fill="#0f1419" fontSize="14" fontFamily="Segoe UI, sans-serif">
        <tspan x="18" y="96">Komunikat: od 1 kwietnia obowiązuje zakaz</tspan>
        <tspan x="18" y="116">grillowania na balkonach w parzyste weekendy.</tspan>
        <tspan x="18" y="136">W nieparzyste grillujemy bez ograniczeń.</tspan>
        <tspan x="18" y="156">Kara: 500 zł albo trzy kiełbaski.</tspan>
      </text>
      <path d="M18 176 h364" stroke="#eff3f4" />
      <text x="18" y="200" fill="#536471" fontSize="12" fontFamily="Segoe UI, sans-serif">
        9:12 · 17 gru 2026 · 48 tys. wyświetleń
      </text>
      <text x="18" y="230" fill="#536471" fontSize="12" fontFamily="Segoe UI, sans-serif">
        💬 412    🔁 2 104    ♡ 5 980
      </text>
    </>
  ),
  'cat-tram': () => (
    <>
      <rect width="400" height="250" fill="#e8e2d4" />
      {/* okna tramwaju */}
      <rect x="20" y="20" width="160" height="100" rx="8" fill="#a8cde6" />
      <rect x="220" y="20" width="160" height="100" rx="8" fill="#a8cde6" />
      <path d="M20 90 q60 -30 160 -10" stroke="#7fae76" strokeWidth="18" fill="none" opacity="0.7" />
      <path d="M220 95 q80 -40 160 -5" stroke="#7fae76" strokeWidth="18" fill="none" opacity="0.7" />
      <rect x="0" y="128" width="400" height="6" fill="#c4b9a3" />
      {/* poręcz */}
      <rect x="198" y="0" width="6" height="250" fill="#f2c230" />
      {/* fotele */}
      <rect x="40" y="140" width="130" height="80" rx="12" fill="#c0392b" />
      <rect x="40" y="200" width="130" height="30" rx="8" fill="#9e2d22" />
      <rect x="240" y="140" width="130" height="80" rx="12" fill="#c0392b" />
      <rect x="240" y="200" width="130" height="30" rx="8" fill="#9e2d22" />
      {/* kot */}
      <ellipse cx="300" cy="188" rx="38" ry="26" fill="#3d3d3d" />
      <circle cx="300" cy="150" r="24" fill="#3d3d3d" />
      <path d="M280 136 l-4 -22 l16 12 z M320 136 l4 -22 l-16 12 z" fill="#3d3d3d" />
      <ellipse cx="291" cy="148" rx="5" ry="6" fill="#e8d14a" />
      <ellipse cx="309" cy="148" rx="5" ry="6" fill="#e8d14a" />
      <ellipse cx="291" cy="149" rx="1.6" ry="4.5" fill="#222" />
      <ellipse cx="309" cy="149" rx="1.6" ry="4.5" fill="#222" />
      <path d="M296 160 l4 3 l4 -3" stroke="#e7a0a0" strokeWidth="2" fill="none" />
      <path d="M336 196 q30 -6 26 -34" stroke="#3d3d3d" strokeWidth="9" fill="none" strokeLinecap="round" />
      {/* tabliczka */}
      <rect x="60" y="34" width="100" height="26" rx="4" fill="#fff" opacity="0.85" />
      <path d="M72 47 h76" stroke="#888" strokeWidth="3" />
    </>
  ),
}

/** Ulica Rynkowa: zalana (zdjęcie z 2019 roku) albo sucha (Street View). */
function Street({ wet }: { wet: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={wet ? 'art-sky' : 'art-sky-dry'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wet ? '#7d8a96' : '#8fb8dc'} />
          <stop offset="1" stopColor={wet ? '#b9c2c9' : '#d6e6f2'} />
        </linearGradient>
        <linearGradient id="art-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a6a4f" />
          <stop offset="1" stopColor="#4d4231" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill={wet ? 'url(#art-sky)' : 'url(#art-sky-dry)'} />
      {/* kamienice */}
      <rect x="0" y="40" width="110" height="170" fill="#c9a77c" />
      <rect x="110" y="70" width="90" height="140" fill="#9fb0a0" />
      <rect x="200" y="30" width="120" height="180" fill="#d8c8a8" />
      <rect x="320" y="60" width="80" height="150" fill="#b48a78" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`a${r}${c}`} x={14 + c * 32} y={58 + r * 38} width="18" height="24" fill="#4a5560" />
        )),
      )}
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => <rect key={`b${r}${c}`} x={126 + c * 36} y={86 + r * 34} width="18" height="22" fill="#3f4b52" />),
      )}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => <rect key={`c${r}${c}`} x={214 + c * 36} y={46 + r * 36} width="20" height="24" fill="#4a5560" />),
      )}
      {[0, 1, 2].map((r) => <rect key={`d${r}`} x={344} y={78 + r * 36} width="22" height="24" fill="#3f4b52" />)}
      {/* szyld sklepu */}
      <rect x="214" y="176" width="92" height="16" fill="#2d5f8a" />
      <rect x="24" y="168" width="60" height="44" fill="#3a3a3a" />
      {wet ? (
        <>
          {/* woda */}
          <rect x="0" y="190" width="400" height="60" fill="url(#art-water)" />
          <path d="M0 192 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#a39072" strokeWidth="2" />
          <path d="M30 215 h60 M150 228 h80 M280 212 h70" stroke="#8d7c60" strokeWidth="2" />
          {/* zatopiony samochód */}
          <path d="M140 196 q6 -18 30 -18 h40 q22 0 30 18 z" fill="#8a2c2c" />
          <path d="M160 188 l8 -8 h34 l10 8 z" fill="#c8d4dc" />
        </>
      ) : (
        <>
          {/* chodnik i jezdnia */}
          <rect x="0" y="206" width="400" height="44" fill="#5e5e5e" />
          <rect x="0" y="198" width="400" height="10" fill="#a8a39a" />
          <path d="M20 230 h50 M120 230 h50 M220 230 h50 M320 230 h50" stroke="#e8e8e8" strokeWidth="3" />
          {/* zaparkowany samochód */}
          <path d="M140 214 q6 -18 30 -18 h40 q22 0 30 18 v8 h-100 z" fill="#8a2c2c" />
          <path d="M160 206 l8 -8 h34 l10 8 z" fill="#c8d4dc" />
          <circle cx="160" cy="223" r="7" fill="#222" />
          <circle cx="222" cy="223" r="7" fill="#222" />
        </>
      )}
      {/* znak drogowy */}
      <rect x="352" y="120" width="4" height="80" fill="#666" />
      <circle cx="354" cy="118" r="12" fill="#fff" stroke="#c0392b" strokeWidth="4" />
    </>
  )
}

/** Rynek z ratuszem; kolory ścian ratusza zmienia wizualizacja „różowego ratusza”. */
function Rynek({ walls, tower }: { walls: string; tower: string }) {
  return (
    <>
      <rect width="400" height="250" fill="#a9c9e4" />
      <circle cx="340" cy="40" r="18" fill="#f6e3a1" />
      {/* ratusz z wieżą */}
      <rect x="160" y="70" width="80" height="120" fill={walls} />
      <rect x="185" y="20" width="30" height="60" fill={tower} />
      <path d="M180 22 l20 -18 l20 18 z" fill="#7d4f3a" />
      <circle cx="200" cy="44" r="8" fill="#f4f1e8" stroke="#6b5b45" strokeWidth="2" />
      <rect x="188" y="150" width="24" height="40" fill="#5b4636" />
      {[0, 1].map((r) => [0, 1, 2].map((c) => <rect key={`r${r}${c}`} x={170 + c * 24} y={88 + r * 30} width="12" height="18" fill="#4a5560" />))}
      {/* kamienice po bokach */}
      <rect x="0" y="80" width="70" height="110" fill="#c9a77c" />
      <rect x="70" y="95" width="70" height="95" fill="#e3b4a4" />
      <rect x="260" y="90" width="70" height="100" fill="#9fb0a0" />
      <rect x="330" y="75" width="70" height="115" fill="#d8c8a8" />
      {[0, 1, 2, 3].map((k) => [0, 1].map((r) => <rect key={`k${k}${r}`} x={14 + k * 72 + (k > 1 ? 110 : 0)} y={104 + r * 32} width="14" height="18" fill="#4a5560" />))}
      {/* bruk */}
      <rect x="0" y="190" width="400" height="60" fill="#9a958c" />
      <path d="M0 210 h400 M0 230 h400 M60 190 l-20 60 M140 190 l-10 60 M260 190 l10 60 M340 190 l20 60" stroke="#87827a" strokeWidth="2" />
      {/* ławka i latarnia */}
      <rect x="96" y="200" width="40" height="6" fill="#6b4a2f" />
      <rect x="300" y="140" width="4" height="70" fill="#444" />
      <circle cx="302" cy="138" r="7" fill="#f4e7b5" stroke="#444" strokeWidth="2" />
    </>
  
  )
}

/** Wnętrze galerii handlowej z dwóch stron; `boar` = dzik biegnący między sklepami. */
function Galeria({ boar, flip = false }: { boar: boolean; flip?: boolean }) {
  return (
    <g transform={flip ? 'translate(400 0) scale(-1 1)' : undefined}>
      <rect width="400" height="250" fill="#e9e4da" />
      {/* świetlik i antresola */}
      <path d="M0 0 h400 v40 h-400 z" fill="#cfe3f1" />
      <path d="M0 40 h400" stroke="#b9b2a5" strokeWidth="6" />
      <rect x="0" y="40" width="400" height="56" fill="#d8d1c3" />
      <path d="M0 96 h400" stroke="#9e978a" strokeWidth="3" />
      {/* witryny sklepów */}
      <rect x="10" y="108" width="110" height="92" fill="#f7f3ea" stroke="#8d8577" strokeWidth="3" />
      <rect x="10" y="108" width="110" height="18" fill="#c0392b" />
      <rect x="140" y="108" width="110" height="92" fill="#f7f3ea" stroke="#8d8577" strokeWidth="3" />
      <rect x="140" y="108" width="110" height="18" fill="#2d5f8a" />
      <rect x="270" y="108" width="120" height="92" fill="#f7f3ea" stroke="#8d8577" strokeWidth="3" />
      <rect x="270" y="108" width="120" height="18" fill="#2e7d32" />
      <rect x="30" y="140" width="30" height="50" fill="#d0c6b4" />
      <rect x="170" y="140" width="50" height="40" fill="#d0c6b4" />
      <rect x="300" y="150" width="60" height="40" fill="#d0c6b4" />
      {/* posadzka */}
      <rect x="0" y="200" width="400" height="50" fill="#bfb6a6" />
      <path d="M0 225 h400 M80 200 l-30 50 M200 200 v50 M320 200 l30 50" stroke="#aaa192" strokeWidth="2" />
      {/* ławka i donica */}
      <rect x="250" y="208" width="60" height="8" fill="#6b4a2f" />
      <circle cx="355" cy="205" r="14" fill="#4f8a3a" />
      <rect x="345" y="210" width="20" height="18" fill="#8d6e4f" />
      {boar && (
        <g>
          <ellipse cx="150" cy="214" rx="40" ry="20" fill="#4a3b2e" />
          <path d="M112 206 l-18 8 l18 8 z" fill="#4a3b2e" />
          <circle cx="116" cy="208" r="2" fill="#111" />
          <path d="M98 216 q-4 2 -2 5" stroke="#eee" strokeWidth="2" fill="none" />
          <path d="M130 230 v12 M150 232 v12 M170 230 v12 M185 228 v12" stroke="#3a2e24" strokeWidth="5" />
          <path d="M188 206 q8 -4 8 4" stroke="#3a2e24" strokeWidth="3" fill="none" />
        </g>
      )}
    </g>
  )
}
