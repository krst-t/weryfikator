import type { WebBlock } from '../../data/web/types'

const nf = (n: number, digits = 1) => n.toLocaleString('pl-PL', { maximumFractionDigits: digits })

/** Gwiazdki oceny 1–5. */
export function Stars({ n }: { n: number }) {
  return (
    <span className="site-stars" role="img" aria-label={`Ocena ${nf(n)} na 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={n >= i - 0.25 ? 'on' : n >= i - 0.75 ? 'half' : ''}>
          ★
        </i>
      ))}
    </span>
  )
}

export function Rating({ score, text }: { score: number; text: string }) {
  return (
    <div className="site-rating">
      <b>{score.toLocaleString('pl-PL', { minimumFractionDigits: 1 })}</b>
      <Stars n={score} />
      <span>{text}</span>
    </div>
  )
}

/** Prosty wykres słupkowy albo liniowy. Oś może nie zaczynać się od zera (`from`), tak jak na wykresach, które mają zmylić. */
export function Chart({ title, kind, unit, from = 0, points }: Extract<WebBlock, { t: 'chart' }>) {
  const W = 560
  const H = 220
  const pad = { l: 52, r: 12, t: 14, b: 30 }
  const top = Math.max(...points.map((p) => p.value))
  const max = from + (top - from) * 1.12
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - (v - from) / (max - from))
  const step = (W - pad.l - pad.r) / points.length
  const x = (i: number) => pad.l + step * (i + 0.5)
  const ticks = [0, 0.5, 1].map((t) => from + (top - from) * t)
  return (
    <figure className="site-chart">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
        {ticks.map((t) => (
          <g key={t}>
            <path d={`M${pad.l} ${y(t)} H${W - pad.r}`} stroke="#e3e3e3" />
            <text x={pad.l - 6} y={y(t) + 4} textAnchor="end">
              {nf(t)} {unit}
            </text>
          </g>
        ))}
        {kind === 'line' && (
          <path d={points.map((p, i) => `${i ? 'L' : 'M'}${x(i)} ${y(p.value)}`).join(' ')} fill="none" stroke="var(--site-color, #1a73e8)" strokeWidth="2.5" />
        )}
        {points.map((p, i) => (
          <g key={p.label}>
            {kind === 'bars' ? (
              <rect x={x(i) - step * 0.3} y={y(p.value)} width={step * 0.6} height={Math.max(1, y(from) - y(p.value))} fill="var(--site-color, #1a73e8)" />
            ) : (
              <circle cx={x(i)} cy={y(p.value)} r="3.5" fill="var(--site-color, #1a73e8)" />
            )}
            <text x={x(i)} y={y(p.value) - 6} textAnchor="middle">
              {nf(p.value)}
            </text>
            <text x={x(i)} y={H - 10} textAnchor="middle">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}
