import { useEffect, useState } from 'react'
import type { Mail as MailData } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import type { AppProps } from '../AppContent'
import { AppNav } from '../edge/AppNav'
import { Blocks } from '../edge/SitePage'
import './mail.css'

const FOLDERS = [
  { id: 'inbox', name: 'Odebrane' },
  { id: 'junk', name: 'Wiadomości-śmieci' },
] as const

/**
 * Poczta redakcji. Podejrzane maile czytelnicy przesyłają jako załączniki .eml, więc widać je tak,
 * jak przyszły do nich: z prawdziwym adresem nadawcy, linkami i nagłówkami.
 */
export function Mail({ win, setTitle }: AppProps) {
  const { mails } = useWeb()
  // wejście ze zgłoszenia w Komunikatorze (nowe params) ma pierwszeństwo przed wcześniejszym wyborem z listy
  const [pick, setPick] = useState<{ params: unknown; id?: string; folder?: MailData['folder'] } | null>(null)
  const mine = pick && pick.params === win.params ? pick : null
  const current = mails.find((m) => m.id === (mine?.id ?? win.params?.item)) ?? mails[0]
  const folder = mine?.folder ?? current?.folder ?? 'inbox'
  useEffect(() => setTitle(current ? `${current.subject} – Poczta` : 'Poczta'), [current, setTitle])
  const list = mails.filter((m) => m.folder === folder)

  return (
    <div className="ml">
      <aside className="ml-folders">
        <b>redakcja@sprawdzam.net</b>
        {FOLDERS.map((f) => (
          <button key={f.id} className={folder === f.id ? 'active' : ''} onClick={() => setPick({ params: win.params, id: current?.id, folder: f.id })}>
            {f.name} <span>{mails.filter((m) => m.folder === f.id).length}</span>
          </button>
        ))}
      </aside>
      <div className="ml-list">
        {list.length === 0 && <p className="ml-empty">Brak wiadomości.</p>}
        {list.map((m) => (
          <button key={m.id} className={m.id === current?.id ? 'active' : ''} onClick={() => setPick({ params: win.params, id: m.id })}>
            <b>{m.from.name}</b>
            <span>{m.subject}</span>
            <small>{m.date}</small>
          </button>
        ))}
      </div>
      <main className="ml-read">
        {current && current.folder === folder ? <Reader key={current.id} m={current} /> : <p className="ml-empty">Wybierz wiadomość z listy.</p>}
      </main>
    </div>
  )
}

function Reader({ m }: { m: MailData }) {
  const [headers, setHeaders] = useState(false)
  const [file, setFile] = useState<number | null>(null)
  const attachment = file === null ? undefined : m.attachments?.[file]
  return (
    <AppNav>
      <h1>{m.subject}</h1>
      <div className="ml-meta">
        <Anchor anchor={m.fromAnchor} className="ml-from">
          <b>{m.from.name}</b> &lt;{m.from.address}&gt;
        </Anchor>
        <span>
          Do: {m.to} · {m.date}
        </span>
        {m.headers && (
          <button className="ml-toggle" onClick={() => setHeaders(!headers)} aria-expanded={headers}>
            {headers ? 'Ukryj nagłówki' : 'Pokaż nagłówki wiadomości'}
          </button>
        )}
      </div>
      {headers && (
        <div className="ml-headers">
          {m.headers!.map((h) => (
            <Anchor key={h.label} anchor={h.anchor} className="ml-header">
              <span>{h.label}:</span> <span>{h.value}</span>
            </Anchor>
          ))}
        </div>
      )}
      <div className="ml-body">
        <Blocks blocks={m.body} pageUrl="poczta" />
      </div>
      {m.attachments?.map((a, i) => (
        <button key={a.name} className={`ml-file${file === i ? ' active' : ''}`} onClick={() => setFile(file === i ? null : i)}>
          📎 {a.name} <span>{file === i ? 'zamknij podgląd' : 'podgląd'}</span>
        </button>
      ))}
      {attachment && (
        <div className="ml-preview">
          <Blocks blocks={attachment.blocks} pageUrl="poczta" />
        </div>
      )}
    </AppNav>
  )
}
