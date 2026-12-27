import { Link } from './Link'
import { canonical } from './url'

/** adres w treści posta, np. „zofia-i-syn.shop” albo „x.com/kto/status/1”; bez adresów e-mail i kropki na końcu */
const URL_IN_TEXT = /(?<![\w@.-])((?:https?:\/\/)?(?:[a-z\d-]+\.)+[a-z]{2,}(?:\/[^\s„”"),]*)?)/gi
/** końcówki, które naprawdę są domenami: „godz.dzisiaj” nie jest adresem */
const TLD = /\.(pl|com|org|net|eu|info|tv|top|site|shop|online)(\/|$)/i

/** Tekst posta: serwisy społecznościowe same zamieniają adresy na linki. */
export function LinkedText({ text }: { text: string }) {
  return text.split(URL_IN_TEXT).map((part, i) => {
    const bare = part.replace(/[.!?:]+$/, '')
    if (i % 2 === 0 || !TLD.test(bare)) return part
    return (
      <span key={i}>
        <Link url={canonical(bare)}>{bare}</Link>
        {part.slice(bare.length)}
      </span>
    )
  })
}
