import { useState } from 'react'
import { Art } from '../../data/art'
import { imageUrl, isHiddenPage, siteOf, webImage } from '../../data/web'
import { useWeb } from '../../game/web'
import type { WebBlock, WebPage } from '../../data/web/types'
import type { ArtId } from '../../game/types'
import { Anchor } from '../../game/Anchor'
import { Link } from './Link'
import { useEdgeNav } from './nav'

/** Strona serwisu zbudowana z bloków danych (src/data/web/). */
export function SitePage({ page }: { page: WebPage }) {
  const site = siteOf(page.url)
  return (
    <div className={`site site-${site.font}`} style={{ ['--site-color' as string]: site.color }}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link url={site.host} className="site-name">
            {site.name}
          </Link>
          {site.tagline && <span className="site-tagline">{site.tagline}</span>}
          {site.nav && (
            <nav>
              {site.nav.map((n) => (
                <Link key={n.label} url={n.url}>
                  {n.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>
      <main className="site-main">
        {page.blocks.map((b, i) => (
          <Anchor key={i} anchor={b.anchor} className={`site-block blk-${b.t}`}>
            <Block b={b} pageUrl={page.url} />
          </Anchor>
        ))}
      </main>
      <footer className="site-footer">© 2026 {site.name}</footer>
    </div>
  )
}

function Block({ b, pageUrl }: { b: WebBlock; pageUrl: string }) {
  switch (b.t) {
    case 'h1':
      return <h1>{b.text}</h1>
    case 'h2':
      return <h2>{b.text}</h2>
    case 'p':
    case 'lead':
    case 'meta':
    case 'note':
      return <p>{b.text}</p>
    case 'img':
      return <PageImage art={b.art} file={b.file} caption={b.caption} pageUrl={pageUrl} />
    case 'author':
      return (
        <div className="site-author">
          <span className="site-avatar" data-snip-ignore>{b.name[0]}</span>
          <div>
            <b>{b.url ? <Link url={b.url}>{b.name}</Link> : b.name}</b>
            <span className="site-when">{b.text}</span>
          </div>
        </div>
      )
    case 'comment':
      return (
        <div className="site-comment">
          <span className="site-avatar" data-snip-ignore>{b.author[0]}</span>
          <div>
            <b>{b.url ? <Link url={b.url}>{b.author}</Link> : b.author}</b> <span className="site-when">{b.when}</span>
            <p>{b.text}</p>
          </div>
        </div>
      )
    case 'links':
      return <Links title={b.title} items={b.items} />
    case 'form':
      return <PhishingForm title={b.title} fields={b.fields} button={b.button} />
  }
}

/** Lista linków. Link do strony ukrytej sprawy znika, jakby tej strony jeszcze nie było. */
function Links({ title, items }: { title: string; items: { label: string; url: string; date?: string }[] }) {
  const web = useWeb()
  const shown = items.filter((it) => !isHiddenPage(it.url, web))
  if (!shown.length) return null
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {shown.map((it) => (
          <li key={it.label}>
            <Link url={it.url}>{it.label}</Link>
            {it.date && <span className="site-when"> · {it.date}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Obraz na stronie: prawy przycisk otwiera menu przeglądarki (m.in. „Zapisz obraz jako…”). */
function PageImage({ art, file, caption, pageUrl }: { art: ArtId; file: string; caption?: string; pageUrl: string }) {
  const nav = useEdgeNav()
  return (
    <figure onContextMenu={(e) => nav.imageMenu(e, webImage(file, art, caption ?? ''), imageUrl(pageUrl, file))}>
      <Art id={art} alt={caption ?? ''} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/** Formularz oszustów: nic nie wysyła, a po kliknięciu wyjaśnia, co by się stało naprawdę. */
function PhishingForm({ title, fields, button }: { title: string; fields: string[]; button: string }) {
  const [sent, setSent] = useState(false)
  return (
    <form
      className="site-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <h2>{title}</h2>
      {fields.map((f) => (
        <label key={f}>
          {f}
          <input readOnly placeholder={f} tabIndex={-1} />
        </label>
      ))}
      <button>{button}</button>
      {sent && (
        <p className="site-form-warning">
          Stop! W prawdziwym internecie właśnie oddałbyś oszustom dane swojej karty. Nigdy nie podawaj numeru karty ani kodu CVV na
          stronie, której nie sprawdziłeś.
        </p>
      )}
    </form>
  )
}
