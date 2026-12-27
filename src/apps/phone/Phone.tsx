import { useEffect, useState } from 'react'
import { Art } from '../../data/art'
import { webImage } from '../../data/web'
import type { Thread } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import type { AppProps } from '../AppContent'
import { AppNav } from '../edge/AppNav'
import { Link } from '../edge/Link'
import { useEdgeNav } from '../edge/nav'
import './phone.css'

/** Łącze z telefonem: SMS-y i czaty, które czytelnicy udostępnili redakcji. */
export function Phone({ win, setTitle }: AppProps) {
  const { threads } = useWeb()
  // wejście ze zgłoszenia w Komunikatorze (nowe params) ma pierwszeństwo przed wcześniejszym wyborem z listy
  const [pick, setPick] = useState<{ params: unknown; id: string } | null>(null)
  const id = pick && pick.params === win.params ? pick.id : win.params?.item
  const t = threads.find((x) => x.id === id) ?? threads[0]
  useEffect(() => setTitle(t ? `${t.name} – Łącze z telefonem` : 'Łącze z telefonem'), [t, setTitle])
  return (
    <div className="ph-link">
      <aside>
        <h2>Wiadomości</h2>
        {threads.map((x) => (
          <button key={x.id} className={x === t ? 'active' : ''} onClick={() => setPick({ params: win.params, id: x.id })}>
            <span className={`ph-app ${x.app}`} data-snip-ignore>
              {x.app === 'SMS' ? '💬' : '✆'}
            </span>
            <span>
              <b>{x.name}</b>
              <small>
                {x.app} · {x.owner}
              </small>
            </span>
          </button>
        ))}
      </aside>
      {t && (
        <AppNav>
          <Conversation key={t.id} t={t} />
        </AppNav>
      )}
    </div>
  )
}

function Conversation({ t }: { t: Thread }) {
  const nav = useEdgeNav()
  return (
    <main className={`ph-talk ${t.app}`}>
      <header>
        <b>{t.name}</b>
        {t.number && <span>{t.number}</span>}
        <small>{t.owner}</small>
      </header>
      <div className="ph-scroll">
        {t.info?.map((i) => (
          <Anchor key={i.text} anchor={i.anchor} className="ph-info">
            {i.text}
          </Anchor>
        ))}
        {t.messages.map((m, i) =>
          m.from === 'date' ? (
            <p key={i} className="ph-date">
              {m.text}
            </p>
          ) : (
            <div key={i} className={`ph-row ${m.from}`}>
              <Anchor anchor={m.anchor} className="ph-msg">
                {m.tag && <small className="ph-tag">{m.tag}</small>}
                {m.image && (
                  <figure onContextMenu={(e) => nav.imageMenu(e, webImage(m.image!.file, m.image!.art, m.text), '')}>
                    <Art id={m.image.art} alt="Zdjęcie w wiadomości" />
                  </figure>
                )}
                {m.text && <p>{m.text}</p>}
                {m.link && <Link url={m.link.url}>{m.link.text}</Link>}
                {m.when && <small>{m.when}</small>}
              </Anchor>
            </div>
          ),
        )}
      </div>
      <footer>Rozmowa udostępniona redakcji. Możesz ją tylko czytać.</footer>
    </main>
  )
}
