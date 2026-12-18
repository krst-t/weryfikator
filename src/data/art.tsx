import type { ReactElement } from 'react'
import type { ArtId } from '../game/types'
import { ART_ANCHORS } from './artAnchors'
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
  flood: () => <Street wet />,
  rynkowa: () => <Street wet={false} />,
  rynek: () => (
    <>
      <rect width="400" height="250" fill="#a9c9e4" />
      <circle cx="340" cy="40" r="18" fill="#f6e3a1" />
      {/* ratusz z wieżą */}
      <rect x="160" y="70" width="80" height="120" fill="#d9c7a5" />
      <rect x="185" y="20" width="30" height="60" fill="#cdb894" />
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
