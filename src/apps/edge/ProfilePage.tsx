import { LinkedText } from './LinkedText'
import { useWeb } from '../../game/web'
import { Anchor } from '../../game/Anchor'

/** Profil w serwisie społecznościowym: kim jest autor, od kiedy ma konto i co zwykle publikuje. */
export function ProfilePage({ url }: { url: string }) {
  const p = useWeb().profileAt(url)!
  const x = p.platform === 'X'
  return (
    <div className={`svc pf ${x ? 'pf-x' : 'pf-fb'}`}>
      <header className="pf-top">{x ? <b className="pf-brand">𝕏</b> : <b className="pf-brand">facebook</b>}</header>
      <div className="pf-cover" />
      <div className="pf-head">
        <span className={`pf-avatar${p.avatar ? '' : ' empty'}`} aria-label={p.avatar ? 'Zdjęcie profilowe' : 'Brak zdjęcia profilowego'} data-snip-ignore>
          {p.avatar ?? (
            <svg viewBox="0 0 40 40" width="60" height="60" aria-hidden>
              <circle cx="20" cy="15" r="8" fill="#fff" />
              <path d="M5 38 q15 -20 30 0" fill="#fff" />
            </svg>
          )}
        </span>
        <div>
          <h1>{p.name}</h1>
          {p.handle && <span className="pf-handle">{p.handle}</span>}
          <span className="pf-stats">{p.stats.map((s) => `${s.value} ${s.label}`).join(' · ')}</span>
        </div>
      </div>
      <div className="pf-body">
        <aside>
          <section className="pf-box">
            <h2>Informacje</h2>
            {p.bio && (
              <Anchor anchor={p.bioAnchor} className="pf-bio">
                {p.bio}
              </Anchor>
            )}
            <ul>
              {p.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section className="pf-box">
            <h2>{x ? 'Informacje o koncie' : 'Przejrzystość profilu'}</h2>
            {p.about.map((a) => (
              <Anchor key={a.text} anchor={a.anchor} className="pf-about">
                {a.text}
              </Anchor>
            ))}
          </section>
        </aside>
        <main>
          {p.posts.map((post) => (
            <Anchor key={post.text} anchor={post.anchor} className="pf-box pf-post">
              <span className="pf-post-head">
                <b>{p.name}</b> · {post.when}
              </span>
              <p>
                <LinkedText text={post.text} />
              </p>
              {post.stats && <span className="pf-post-stats">{post.stats}</span>}
            </Anchor>
          ))}
        </main>
      </div>
    </div>
  )
}
