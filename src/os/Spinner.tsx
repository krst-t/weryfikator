/** Klasyczny wskaźnik ładowania Windows: 5 kropek krążących po okręgu. */
export function Spinner({ size = 40, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <div className="win-spinner" style={{ width: size, height: size, ['--dot' as string]: color }} aria-label="Ładowanie">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ animationDelay: `${i * 0.24}s` }} />
      ))}
    </div>
  )
}
