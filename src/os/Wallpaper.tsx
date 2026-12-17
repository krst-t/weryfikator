/** Tapeta w stylu „Bloom” z Windows 11 (jasny motyw), narysowana w SVG. */
const PETALS = [
  { a: -78, s: 0.82 },
  { a: -52, s: 0.95 },
  { a: -24, s: 1.05 },
  { a: 0, s: 1.12 },
  { a: 24, s: 1.05 },
  { a: 52, s: 0.95 },
  { a: 78, s: 0.82 },
]

export function Wallpaper({ dim = 0 }: { dim?: number }) {
  return (
    <svg className="wallpaper" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id="wp-bg" cx="50%" cy="62%" r="75%">
          <stop offset="0" stopColor="#eef4fc" />
          <stop offset="0.55" stopColor="#c9dbf2" />
          <stop offset="1" stopColor="#97b6e2" />
        </radialGradient>
        <linearGradient id="wp-petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#002f9e" />
          <stop offset="0.45" stopColor="#1462dc" />
          <stop offset="0.85" stopColor="#62a8f5" />
          <stop offset="1" stopColor="#bfe0ff" />
        </linearGradient>
        <linearGradient id="wp-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="wp-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <filter id="wp-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#wp-bg)" />
      <ellipse cx="960" cy="700" rx="420" ry="120" fill="#2a5db8" opacity="0.18" filter="url(#wp-shadow)" />
      <g transform="translate(960 700)" filter="url(#wp-soft)">
        {PETALS.map(({ a, s }) => (
          <g key={a} transform={`rotate(${a}) scale(${s})`}>
            <path
              d="M0 0 C -150 -120 -175 -350 0 -520 C 175 -350 150 -120 0 0 Z"
              fill="url(#wp-petal)"
              opacity="0.82"
              style={{ mixBlendMode: 'multiply' }}
            />
            <path d="M0 -20 C -60 -150 -70 -330 0 -480 C 20 -330 15 -150 0 -20 Z" fill="url(#wp-sheen)" />
          </g>
        ))}
      </g>
      {dim > 0 && <rect width="1920" height="1080" fill="#000" opacity={dim} />}
    </svg>
  )
}
