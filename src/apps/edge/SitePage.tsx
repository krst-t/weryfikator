import { useState, type ReactNode } from 'react'
import { Art } from '../../data/art'
import { imageUrl, isHiddenPage, siteOf, webImage } from '../../data/web'
import { useWeb } from '../../game/web'
import type { Site, WebBlock, WebPage } from '../../data/web/types'
import type { ArtId } from '../../game/types'
import { Anchor } from '../../game/Anchor'
import { useGame } from '../../game/state'
import { Link } from './Link'
import { LinkedText } from './LinkedText'
import { useEdgeNav } from './nav'
import { Chart, Rating, Stars } from './Figures'
import { VideoPlayer } from './VideoPlayer'

/** Strona serwisu zbudowana z bloków danych (src/data/web/). */
export function SitePage({ page }: { page: WebPage }) {
  return (
    <SiteFrame site={siteOf(page.url)}>
      <Blocks blocks={page.blocks} pageUrl={page.url} />
    </SiteFrame>
  )
}

const isSocial = (url: string) => /^(www\.facebook\.com|x\.com)(\/|$)/.test(url)

/** Bloki treści, każdy w swojej (niewidocznej) kotwicy; także w Poczcie i rejestrach. */
export function Blocks({ blocks, pageUrl }: { blocks: WebBlock[]; pageUrl: string }) {
  return blocks.map((b, i) => (
    <Anchor key={i} anchor={b.anchor} className={`site-block blk-${b.t}`}>
      <Block b={b} pageUrl={pageUrl} />
    </Anchor>
  ))
}

/** Nagłówek i stopka serwisu. */
export function SiteFrame({ site, children }: { site: Site; children: ReactNode }) {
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
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        © 2026 {site.name}
        {site.footer?.map((f) => (
          <span key={f.url}>
            {' · '}
            <Link url={f.url}>{f.label}</Link>
          </span>
        ))}
      </footer>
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
      return <p>{isSocial(pageUrl) ? <LinkedText text={b.text} /> : b.text}</p>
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
            <p>{isSocial(pageUrl) ? <LinkedText text={b.text} /> : b.text}</p>
          </div>
        </div>
      )
    case 'links':
      return <Links title={b.title} items={b.items} />
    case 'link':
      return (
        <Link url={b.url} className={b.button ? 'site-linkbtn' : ''}>
          {b.text}
        </Link>
      )
    case 'table':
      return (
        <div className="site-table" style={{ ['--cols' as string]: b.rows[0]?.length ?? 1 }}>
          {b.columns && (
            <div className="site-tr site-th">
              {b.columns.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          )}
          {b.rows.map((r, i) => (
            <Anchor key={i} anchor={b.anchors?.[i]} className="site-tr">
              {r.map((c, k) => (
                <span key={k}>{c}</span>
              ))}
            </Anchor>
          ))}
        </div>
      )
    case 'rating':
      return <Rating score={b.score} text={b.text} />
    case 'review':
      return (
        <div className="site-review">
          <div className="site-review-head">
            <span className="site-avatar" data-snip-ignore>
              {b.author[0]}
            </span>
            <b>{b.author}</b>
            {b.info && <span className="site-when">{b.info}</span>}
          </div>
          <div className="site-review-stars">
            <Stars n={b.stars} /> <span className="site-when">{b.when}</span>
          </div>
          <p>{b.text}</p>
          {b.reply && (
            <p className="site-review-reply">
              <b>Odpowiedź firmy:</b> {b.reply}
            </p>
          )}
        </div>
      )
    case 'chart':
      return <Chart {...b} />
    case 'video':
      return <VideoPlayer video={b} pageUrl={pageUrl} />
    case 'form':
      return <PhishingForm title={b.title} fields={b.fields} button={b.button} thanks={b.thanks} pageUrl={pageUrl} />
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

/**
 * Formularz na stronie. Działa jak prawdziwy: można wpisać cokolwiek i wysłać. Strona odpowiada tak,
 * jak odpowiedziałaby strona oszustów, bez żadnych ostrzeżeń, bo ostrzeżenie zdradzałoby werdykt.
 * Wpisane dane zostają w polach i nigdzie nie trafiają; gra zapisuje tylko fakt wysłania (game.sendForm).
 */
function PhishingForm({ title, fields, button, thanks, pageUrl }: { title: string; fields: string[]; button: string; thanks?: string; pageUrl: string }) {
  const { sendForm } = useGame()
  const [sent, setSent] = useState(false)
  if (sent) {
    return (
      <div className="site-form">
        <h2>{title}</h2>
        <p className="site-form-thanks">{thanks ?? 'Dziękujemy. Wniosek został wysłany.'}</p>
      </div>
    )
  }
  return (
    <form
      className="site-form"
      onSubmit={(e) => {
        e.preventDefault()
        sendForm(pageUrl)
        setSent(true)
      }}
    >
      <h2>{title}</h2>
      {fields.map((f) => (
        <label key={f}>
          {f}
          <input name={f} autoComplete="off" spellCheck={false} />
        </label>
      ))}
      <button>{button}</button>
    </form>
  )
}
