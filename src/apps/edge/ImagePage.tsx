import { Art } from '../../data/art'
import { useWeb } from '../../game/web'
import { useEdgeNav } from './nav'

/** Sam obraz otwarty w karcie, jak w prawdziwej przeglądarce: ciemne tło, obraz na środku. */
export function ImagePage({ url }: { url: string }) {
  const nav = useEdgeNav()
  const image = useWeb().imageAt(url)!
  return (
    <div className="image-page">
      <figure onContextMenu={(e) => nav.imageMenu(e, image, url)}>
        <Art id={image.art} alt={image.alt} />
      </figure>
    </div>
  )
}
