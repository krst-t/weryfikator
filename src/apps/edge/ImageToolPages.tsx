import { useState, type ReactNode } from 'react'
import { Art } from '../../data/art'
import { Anchor } from '../../game/Anchor'
import { useWeb } from '../../game/web'
import { FilePicker, ImageDrop } from './imageInput'
import { aiUrl, qrUrl } from './url'
import { useEdgeNav } from './nav'
import { useImageInput } from './useImageInput'

type ToolProps = { className: string; name: string; intro: string; toUrl: (file: string) => string; file: string | null; children?: ReactNode }

/** Wspólna strona narzędzia, które bierze obraz: przeciągnięty, wybrany z dysku albo wskazany adresem. */
function ImageTool({ className, name, intro, toUrl, file, children }: ToolProps) {
  const nav = useEdgeNav()
  const input = useImageInput()
  const image = useWeb().imageByFile(file ?? '')
  const [picker, setPicker] = useState(false)
  const [link, setLink] = useState('')
  const [error, setError] = useState(false)
  const open = (key: string | undefined) => (key ? nav.navigate(toUrl(key)) : setError(true))
  return (
    <ImageDrop className={`svc it ${className}`} toUrl={toUrl}>
      <header className="it-head">{name}</header>
      <div className="it-body">
        <p>{intro}</p>
        <div className="it-input">
          <button onClick={() => setPicker(true)}>Wybierz plik</button>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              open(input.fromLink(link))
            }}
          >
            <input
              value={link}
              onChange={(e) => {
                setLink(e.target.value)
                setError(false)
              }}
              placeholder="albo wklej adres obrazu"
              spellCheck={false}
            />
            <button disabled={!link.trim()}>Sprawdź</button>
          </form>
        </div>
        {error && <p className="it-error">Nie udało się wczytać obrazu.</p>}
        {file && (
          <div className="it-result">
            <div className="it-frame">{image ? <Art id={image.art} alt={image.alt} /> : <p>Nie można wczytać obrazu.</p>}</div>
            {image && children}
          </div>
        )}
      </div>
      {picker && (
        <FilePicker
          onClose={() => setPicker(false)}
          onPick={(path) => {
            setPicker(false)
            open(input.fromPath(path))
          }}
        />
      )}
    </ImageDrop>
  )
}

/** Dekoder kodów QR: pokazuje, co jest w kodzie, bez otwierania adresu. */
export function QrPage({ file }: { file: string | null }) {
  const web = useWeb()
  const image = web.imageByFile(file ?? '')
  const qr = image && web.qrFor(image.art)
  return (
    <ImageTool className="it-qr" name="Dekoder kodów QR" intro="Pokaże adres zapisany w kodzie i niczego nie otworzy. Wystarczy zdjęcie, na którym widać kod." toUrl={qrUrl} file={file}>
      <Anchor anchor={qr?.anchor} className="it-out">
        {qr ? (
          <>
            <span>Treść kodu:</span> <b>{qr.text}</b>
          </>
        ) : (
          'Na tym obrazie nie ma czytelnego kodu QR.'
        )}
      </Anchor>
    </ImageTool>
  )
}

/** Wykrywacz AI: podaje procent, a nie dowód. */
export function AiPage({ file }: { file: string | null }) {
  const web = useWeb()
  const image = web.imageByFile(file ?? '')
  const ai = image && web.aiFor(image.art)
  return (
    <ImageTool className="it-ai" name="Wykrywacz AI" intro="Program szacuje, czy obraz mógł powstać w generatorze. Wynik to przypuszczenie i często jest błędny." toUrl={aiUrl} file={file}>
      <Anchor anchor={ai?.anchor} className="it-out">
        <span>Szansa, że obraz wygenerowała AI:</span> <b>{ai?.score}%</b>
        <span className="it-bar">
          <i style={{ width: `${ai?.score}%` }} />
        </span>
      </Anchor>
    </ImageTool>
  )
}
