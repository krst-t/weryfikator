import { useWeb } from '../../game/web'
import { DanePage } from './DanePages'
import { MissingPage, NewTabPage, NotFoundPage, OfflinePage } from './EdgePages'
import { GoogleHome, GoogleResults } from './GooglePages'
import { ImagePage } from './ImagePage'
import { LensHome, LensResults } from './LensPages'
import { MapsPage } from './MapsPages'
import { ProfilePage } from './ProfilePage'
import { SitePage } from './SitePage'
import { TinEyeHome, TinEyeResults } from './TinEyePages'
import { AiPage, QrPage } from './ImageToolPages'
import { RegistryPage } from './RegistryPage'
import { SunCalcPage } from './SunCalcPage'
import { route } from './url'
import { WaybackCalendar, WaybackHome, WaybackSnapshot } from './WaybackPages'
import { WhoisPage } from './WhoisPages'
import './services.css'

/** Strona pod danym adresem (albo strona błędu Edge). */
export function PageView({ url, online }: { url: string; online: boolean }) {
  const web = useWeb()
  const r = route(url, web)
  if (r.kind === 'newtab') return <NewTabPage />
  if (!online) return <OfflinePage />
  switch (r.kind) {
    case 'google':
      return <GoogleHome />
    case 'search':
      return <GoogleResults q={r.q} />
    case 'lens':
      return <LensHome />
    case 'lens-results':
      return <LensResults file={r.file} />
    case 'page':
      return <SitePage page={web.pageAt(r.url)!} />
    case 'image':
      return <ImagePage url={r.url} />
    case 'whois':
      return <WhoisPage domain={r.domain} />
    case 'wayback':
      if (!r.target) return <WaybackHome />
      return r.at ? <WaybackSnapshot target={r.target} at={r.at} /> : <WaybackCalendar target={r.target} />
    case 'tineye':
      return r.file ? <TinEyeResults file={r.file} /> : <TinEyeHome />
    case 'maps':
      return <MapsPage q={r.q} place={r.place} street={r.street} />
    case 'dane':
      return <DanePage q={r.q} dataset={r.dataset} />
    case 'profile':
      return <ProfilePage url={r.url} />
    case 'registry':
      return <RegistryPage id={r.id} q={r.q} />
    case 'qr':
      return <QrPage file={r.file} />
    case 'ai':
      return <AiPage file={r.file} />
    case 'suncalc':
      return <SunCalcPage />
    case 'not-found':
      return r.known ? <MissingPage url={url} /> : <NotFoundPage host={r.host} />
  }
}
