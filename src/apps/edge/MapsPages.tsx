import { useState } from 'react'
import { Art } from '../../data/art'
import { useWeb } from '../../game/web'
import { Anchor } from '../../game/Anchor'
import type { Place } from '../../data/web/types'
import { SearchGlyph } from '../../os/icons'
import { Link } from './Link'
import { Stars } from './Figures'
import { useEdgeNav } from './nav'
import { mapsSearchUrl, placeUrl } from './url'

/** Mapy Google: plan Kamieńca Nadrzecznego, wyszukiwanie miejsc i Street View. */
export function MapsPage({ q, place, street }: { q: string | null; place: string | null; street: boolean }) {
  const web = useWeb()
  const p = place ? web.placeById(place) : undefined
  if (p && street && p.street) return <StreetView place={p} />
  const results = q ? web.searchPlaces(q) : []
  const pins = p ? (p.outside ? [] : [p]) : q ? results.filter((x) => !x.outside) : web.allPlaces().filter((x) => !x.outside)
  return (
    <div className="svc mp">
      <aside className="mp-panel">
        <MapsSearch initial={p?.name ?? q ?? ''} />
        {p && <PlaceCard place={p} />}
        {!p && q && (
          <div className="mp-list">
            {results.length === 0 && <p className="mp-empty">Mapy Google nie mogą znaleźć „{q}”. Sprawdź pisownię albo dodaj nazwę miasta.</p>}
            {results.map((r) => (
              <Link key={r.id} url={placeUrl(r.id)} className="mp-item">
                <b>{r.name}</b>
                <span>{r.kind}</span>
                <span>{r.address}</span>
              </Link>
            ))}
          </div>
        )}
        {!p && !q && <p className="mp-empty">Wyszukaj miejsce w Kamieńcu Nadrzecznym, np. „Rynkowa”, „ratusz” albo „wodowskaz”, lub kliknij pinezkę na mapie.</p>}
      </aside>
      <CityMap pins={pins} selected={p?.id} />
    </div>
  )
}

function MapsSearch({ initial }: { initial: string }) {
  const nav = useEdgeNav()
  const [v, setV] = useState(initial)
  return (
    <form
      className="mp-search"
      onSubmit={(e) => {
        e.preventDefault()
        if (v.trim()) nav.navigate(mapsSearchUrl(v))
      }}
    >
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Szukaj w Mapach Google" aria-label="Szukaj w Mapach Google" spellCheck={false} />
      <button aria-label="Szukaj">
        <SearchGlyph size={16} />
      </button>
    </form>
  )
}

function PlaceCard({ place }: { place: Place }) {
  return (
    <Anchor anchor={place.anchor} className="mp-card">
      {place.street && (
        <Link url={placeUrl(place.id, true)} className="mp-card-photo">
          <Art id={place.street.art} alt={place.name} />
          <span>Street View</span>
        </Link>
      )}
      <h1>{place.name}</h1>
      <p className="mp-kind">{place.kind}</p>
      <p>📍 {place.address}</p>
      {place.description && <p>{place.description}</p>}
      {place.reviews?.map((r) => (
        <Anchor key={r.author} anchor={r.anchor} className="mp-review">
          <b>{r.author}</b> <Stars n={r.stars} /> <span className="mp-muted">{r.when}</span>
          <p>{r.text}</p>
        </Anchor>
      ))}
      {place.street ? (
        <Link url={placeUrl(place.id, true)} className="mp-button">
          Zobacz w Street View
        </Link>
      ) : (
        <p className="mp-muted">Brak zdjęć Street View w tym miejscu.</p>
      )}
    </Anchor>
  )
}

/** Plan miasta rysowany w SVG; pinezki w procentach szerokości i wysokości. */
function CityMap({ pins, selected }: { pins: Place[]; selected?: string }) {
  return (
    <div className="mp-map">
      <div className="mp-canvas">
        <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-label="Mapa: Kamieniec Nadrzeczny">
          <rect width="1000" height="620" fill="#eef0e9" />
          {/* parki */}
          <path d="M760 80 h170 v140 h-170 z" fill="#c8e6c0" />
          <path d="M80 430 q80 -30 170 10 v120 h-180 z" fill="#c8e6c0" />
          {/* Stare Miasto */}
          <path d="M330 200 q150 -40 280 20 q30 130 -40 200 q-140 40 -250 -20 q-40 -110 10 -200 z" fill="#f4ead6" />
          {/* rzeka Wierna */}
          <path d="M-20 520 C200 470 360 470 520 445 S800 390 1020 330" stroke="#9cc6ec" strokeWidth="42" fill="none" />
          <text x="840" y="392" fill="#4f84b8" fontSize="18" fontStyle="italic" transform="rotate(-14 840 392)">
            Wierna
          </text>
          {/* tory kolejowe */}
          <path d="M0 95 C300 120 600 90 1000 70" stroke="#9b9b9b" strokeWidth="4" strokeDasharray="14 8" fill="none" />
          {/* ulice */}
          <g stroke="#fff" strokeLinecap="round" fill="none">
            <path d="M120 0 L240 620" strokeWidth="14" />
            <path d="M0 250 C300 240 600 280 1000 230" strokeWidth="14" />
            <path d="M470 120 L470 400" strokeWidth="10" />
            <path d="M470 270 L560 400 L600 460" strokeWidth="10" />
            <path d="M300 90 L380 300" strokeWidth="8" />
            <path d="M380 300 L640 360" strokeWidth="8" />
            <path d="M600 450 L640 560" strokeWidth="12" />
          </g>
          <g fill="#7a7a7a" fontSize="14">
            <text x="490" y="168">Ratuszowa</text>
            <text x="560" y="408" transform="rotate(55 560 408)">
              Rynkowa
            </text>
            <text x="620" y="262">al. Wolności</text>
            <text x="250" y="160" transform="rotate(75 250 160)">
              Długa
            </text>
          </g>
          <text x="400" y="300" fill="#a08a5c" fontSize="15">
            STARE MIASTO
          </text>
          <text x="20" y="40" fill="#555" fontSize="22" fontWeight="600">
            Kamieniec Nadrzeczny
          </text>
        </svg>
        {pins.map((p) => (
          <Link key={p.id} url={placeUrl(p.id)} className={`mp-pin${p.id === selected ? ' selected' : ''}`}>
            <span className="mp-pin-dot" style={{ left: `${p.x}%`, top: `${p.y}%` }} title={p.name}>
              <span className="mp-pin-label">{p.name}</span>
            </span>
          </Link>
        ))}
      </div>
      <span className="mp-attrib">Dane mapy ©2026</span>
    </div>
  )
}

/** Street View: zdjęcie ulicy z datą wykonania. Porównaj je ze zgłoszonym zdjęciem. */
function StreetView({ place }: { place: Place }) {
  return (
    <Anchor anchor={place.street!.anchor} className="svc mp-street">
      <Art id={place.street!.art} alt={`Street View: ${place.name}`} />
      <div className="mp-street-box">
        <Link url={placeUrl(place.id)} className="mp-street-back">
          ←
        </Link>
        <div>
          <b>{place.name}</b>
          <span>{place.outside ? place.address.split(', ').at(-1) : 'Kamieniec Nadrzeczny'}</span>
          <span>Zdjęcie: {place.street!.date}</span>
        </div>
      </div>
      <span className="mp-attrib">Google Street View</span>
    </Anchor>
  )
}
