import { Art } from '../../data/art'
import { useOs } from '../../os/os'
import { useShares } from '../../game/useShares'
import type { Attachment, Case } from '../../game/types'

const compact = new Intl.NumberFormat('pl-PL', { notation: 'compact', maximumFractionDigits: 1 })

/**
 * Zdjęcie ze zgłoszenia. W Komunikatorze nie da się go zapisać ani przeciągnąć: żeby sprawdzić plik,
 * trzeba otworzyć wpis w przeglądarce i zapisać obraz stamtąd.
 */
function Picture({ a }: { a: Attachment }) {
  return (
    <figure className="material-image" onContextMenu={(e) => e.preventDefault()}>
      <Art id={a.art} alt={a.alt} />
    </figure>
  )
}

/** Zgłoszony materiał tak, jak wygląda w sieci: wpis z serwisu społecznościowego albo artykuł. */
export function MaterialCard({ c }: { c: Case }) {
  const shares = useShares(c.id)
  const { openUrl } = useOs()
  const m = c.material
  if (m.kind === 'post') {
    return (
      <div className="material post">
        {m.url && (
          <button className="material-url" title="Otwórz w Microsoft Edge" onClick={() => openUrl(m.url!)}>
            https://{m.url}
          </button>
        )}
        <div className="material-post-head">
          <span className="material-avatar" data-snip-ignore>{m.author[0]}</span>
          <div>
            {m.authorUrl ? (
              <button className="material-author" title="Otwórz profil w Microsoft Edge" onClick={() => openUrl(m.authorUrl!)}>
                {m.author}
              </button>
            ) : (
              <b>{m.author}</b>
            )}
            <span className="material-sub">
              {m.handle && `${m.handle} · `}
              {m.posted} · {m.platform}
            </span>
          </div>
        </div>
        <p className="material-text">{m.text}</p>
        {m.image && <Picture a={m.image} />}
        <div className="material-stats">
          <span>{compact.format(m.reactions)} reakcji</span>
          <span>{compact.format(m.comments)} komentarzy</span>
          <span className="material-shares">{compact.format(shares)} udostępnień</span>
        </div>
      </div>
    )
  }
  return (
    <div className="material article">
      <button className="material-url" title="Otwórz w Microsoft Edge" onClick={() => openUrl(m.url)}>
        https://{m.url}
      </button>
      <div className="material-site">{m.site}</div>
      {m.image && <Picture a={m.image} />}
      <h3>{m.headline}</h3>
      <p className="material-text">{m.lead}</p>
      <div className="material-stats">
        <span className="material-shares">{compact.format(shares)} udostępnień</span>
      </div>
    </div>
  )
}
