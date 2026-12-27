import { gameNow } from '../../game/clock'
import { useEffect, useState } from 'react'
import { APPS, type AppId } from '../apps'
import {
  BellGlyph,
  BellOffGlyph,
  ChevronDownGlyph,
  ChevronUpGlyph,
  CloseGlyph,
  ShieldIcon,
} from '../icons'
import { useSystem, type SysNotification } from '../system/state'
import { fmtLongDate, fmtTime, useClock } from '../useClock'

type Props = { onActivate: (n: SysNotification) => void }

/** Centrum powiadomień + kalendarz z sesją Fokus (klik w zegar lub dzwonek). */
export function NotificationCenter({ onActivate }: Props) {
  const sys = useSystem()
  const { markAllRead } = sys

  useEffect(() => {
    markAllRead()
  }, [markAllRead, sys.notifications.length])

  return (
    <div className="nc-stack" onMouseDown={(e) => e.stopPropagation()}>
      <div className="flyout-panel nc-card acrylic">
        <div className="nc-head">
          <span className="nc-title">Powiadomienia</span>
          <span className="nc-head-btns">
            {sys.notifications.length > 0 && (
              <button className="win-btn small" onClick={sys.clearAll}>
                Wyczyść wszystko
              </button>
            )}
            <button
              className={`qs-icon-btn${sys.dnd ? ' active' : ''}`}
              title={sys.dnd ? 'Wyłącz tryb Nie przeszkadzać' : 'Nie przeszkadzać'}
              onClick={() => sys.set({ dnd: !sys.dnd, focusUntil: sys.dnd ? null : sys.focusUntil })}
            >
              {sys.dnd ? <BellOffGlyph size={16} /> : <BellGlyph size={16} />}
            </button>
          </span>
        </div>
        {sys.dnd && <p className="nc-dnd-info">Tryb Nie przeszkadzać jest włączony. Powiadomienia nie wyskakują na ekranie.</p>}
        <div className="nc-list">
          {sys.notifications.length === 0 ? (
            <p className="nc-empty">Brak nowych powiadomień</p>
          ) : (
            sys.notifications.map((n) => (
              <NotificationCard key={n.id} n={n} onActivate={() => onActivate(n)} onDismiss={() => sys.dismiss(n.id)} />
            ))
          )}
        </div>
      </div>

      <CalendarCard />
    </div>
  )
}

export function AppBadge({ app, size = 16 }: { app: AppId | 'system'; size?: number }) {
  if (app === 'system') return <ShieldIcon size={size} />
  const { Icon } = APPS[app]
  return <Icon size={size} />
}

export function NotificationCard({
  n,
  onActivate,
  onDismiss,
}: {
  n: SysNotification
  onActivate: () => void
  onDismiss: () => void
}) {
  return (
    <div className="nc-item" onClick={onActivate}>
      <div className="nc-item-app">
        <AppBadge app={n.app} />
        <span>{n.appName}</span>
        <span className="nc-item-time">{fmtTime(n.time)}</span>
        <button
          className="nc-item-close"
          title="Odrzuć"
          onClick={(e) => {
            e.stopPropagation()
            onDismiss()
          }}
        >
          <CloseGlyph size={12} />
        </button>
      </div>
      <div className="nc-item-title">{n.title}</div>
      <div className="nc-item-body">{n.body}</div>
    </div>
  )
}

// ---------------------------------------------------------------- kalendarz

const WEEKDAYS = ['pn', 'wt', 'śr', 'cz', 'pt', 'so', 'nd']
const FOCUS_STEPS = [5, 10, 15, 20, 25, 30, 45, 60, 90, 120, 180, 240]

function CalendarCard() {
  const now = useClock()
  const sys = useSystem()
  const [collapsed, setCollapsed] = useState(false)
  const [view, setView] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1))
  const [picked, setPicked] = useState<string | null>(null)
  const [focusMin, setFocusMin] = useState(30)

  // siatka 6 tygodni od poniedziałku
  const firstWeekday = (view.getDay() + 6) % 7
  const start = new Date(view.getFullYear(), view.getMonth(), 1 - firstWeekday)
  const days = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
  const todayKey = key(now)

  const shiftMonth = (delta: number) => setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1))
  const stepIdx = FOCUS_STEPS.indexOf(focusMin)

  const focusLeft = sys.focusUntil ? Math.max(0, sys.focusUntil - now.getTime()) : 0
  const mm = Math.floor(focusLeft / 60000)
  const ss = Math.floor((focusLeft % 60000) / 1000)

  return (
    <div className="flyout-panel nc-card acrylic">
      <div className="cal-head">
        <button className="cal-date" onClick={() => setView(new Date(now.getFullYear(), now.getMonth(), 1))}>
          {fmtLongDate(now)}
        </button>
        <button className="qs-icon-btn" title={collapsed ? 'Rozwiń kalendarz' : 'Zwiń kalendarz'} onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronUpGlyph size={14} /> : <ChevronDownGlyph size={14} />}
        </button>
      </div>

      {!collapsed && (
        <div className="cal-body">
          <div className="cal-month">
            <span>{view.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' })}</span>
            <span>
              <button className="qs-icon-btn" title="Poprzedni miesiąc" onClick={() => shiftMonth(-1)}>
                <ChevronUpGlyph size={14} />
              </button>
              <button className="qs-icon-btn" title="Następny miesiąc" onClick={() => shiftMonth(1)}>
                <ChevronDownGlyph size={14} />
              </button>
            </span>
          </div>
          <div className="cal-grid">
            {WEEKDAYS.map((w) => (
              <span key={w} className="cal-wd">
                {w}
              </span>
            ))}
            {days.map((d) => {
              const k = key(d)
              const cls = [
                'cal-day',
                d.getMonth() !== view.getMonth() ? 'other' : '',
                k === todayKey ? 'today' : '',
                k === picked ? 'picked' : '',
              ].join(' ')
              return (
                <button key={k} className={cls} onClick={() => setPicked(k)}>
                  {d.getDate()}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="cal-focus">
        {sys.focusUntil ? (
          <>
            <span className="cal-focus-time">
              Fokus {mm}:{String(ss).padStart(2, '0')}
            </span>
            <button className="win-btn" onClick={() => sys.set({ focusUntil: null, dnd: false })}>
              Zakończ sesję
            </button>
          </>
        ) : (
          <>
            <span className="cal-focus-picker">
              <button className="qs-icon-btn" disabled={stepIdx === 0} onClick={() => setFocusMin(FOCUS_STEPS[stepIdx - 1])}>
                −
              </button>
              <span>{focusMin} min</span>
              <button
                className="qs-icon-btn"
                disabled={stepIdx === FOCUS_STEPS.length - 1}
                onClick={() => setFocusMin(FOCUS_STEPS[stepIdx + 1])}
              >
                +
              </button>
            </span>
            <button className="win-btn" onClick={() => sys.set({ focusUntil: gameNow() + focusMin * 60000, dnd: true })}>
              Fokus
            </button>
          </>
        )}
      </div>
    </div>
  )
}
