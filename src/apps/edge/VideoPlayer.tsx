import { useEffect, useState } from 'react'
import { Art } from '../../data/art'
import { frameFile, frameImage, imageUrl } from '../../data/web'
import type { WebBlock } from '../../data/web/types'
import { Anchor } from '../../game/Anchor'
import { useOs } from '../../os/os'
import { useEdgeNav } from './nav'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`

/**
 * Odtwarzacz: nagranie to kilka klatek (ilustracji) z napisami. Można je zatrzymać, przewinąć klatka po klatce
 * i zapisać bieżącą klatkę jako obraz, np. do Google Lens. Prawy przycisk działa jak na zwykłym obrazie.
 */
export function VideoPlayer({ video, pageUrl }: { video: Extract<WebBlock, { t: 'video' }>; pageUrl: string }) {
  const nav = useEdgeNav()
  const { openApp } = useOs()
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const i = Math.max(0, video.frames.findLastIndex((f) => f.at <= time))
  const frame = video.frames[i]

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => {
      setTime((v) => {
        if (v + 0.25 < video.seconds) return v + 0.25
        setPlaying(false)
        return video.seconds
      })
    }, 250)
    return () => clearInterval(t)
  }, [playing, video.seconds])

  const jump = (to: number) => {
    setPlaying(false)
    setTime(video.frames[Math.max(0, Math.min(video.frames.length - 1, to))].at)
  }
  const toggle = () => {
    if (!playing && time >= video.seconds) setTime(0)
    setPlaying(!playing)
  }

  return (
    <div className="site-video">
      <figure onClick={toggle} onContextMenu={(e) => nav.imageMenu(e, frameImage(video, i), imageUrl(pageUrl, frameFile(video.file, i)))}>
        <Art id={frame.art} alt={`Klatka nagrania „${video.title}”, ${clock(frame.at)}`} />
        {!playing && time === 0 && (
          <span className="site-video-play" data-snip-ignore>
            ▶
          </span>
        )}
      </figure>
      {/* napisy pod obrazem: mają własną kotwicę dla tej klatki */}
      <Anchor key={i} anchor={frame.anchor} className="site-video-say">
        {frame.say ? `„${frame.say}”` : '♪ bez słów'}
      </Anchor>
      <div className="site-video-bar" data-snip-ignore>
        <button onClick={toggle} aria-label={playing ? 'Zatrzymaj' : 'Odtwórz'}>
          {playing ? '❚❚' : '▶'}
        </button>
        <button onClick={() => jump(i - 1)} disabled={i === 0} title="Poprzednia klatka">
          ⏮
        </button>
        <button onClick={() => jump(i + 1)} disabled={i === video.frames.length - 1} title="Następna klatka">
          ⏭
        </button>
        <input
          type="range"
          min={0}
          max={video.seconds}
          step={0.25}
          value={time}
          aria-label="Pozycja nagrania"
          onChange={(e) => {
            setPlaying(false)
            setTime(Number(e.target.value))
          }}
        />
        <span>
          {clock(time)} / {clock(video.seconds)}
        </span>
        <button className="save" onClick={() => openApp('saveas', { image: frameImage(video, i) })}>
          Zapisz klatkę
        </button>
      </div>
    </div>
  )
}
