import { useEffect } from 'react'
import { useSystem, type SysNotification } from '../system/state'
import { NotificationCard } from './NotificationCenter'

/** Wyskakujące powiadomienie w prawym dolnym rogu; znika po kilku sekundach i zostaje w centrum powiadomień. */
export function Toast({ onActivate }: { onActivate: (n: SysNotification) => void }) {
  const { toast, hideToast } = useSystem()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(hideToast, toast.duration ?? 7000)
    return () => clearTimeout(t)
  }, [toast, hideToast])

  if (!toast) return null
  return (
    <div className="toast flyout-panel acrylic" key={toast.id} onMouseDown={(e) => e.stopPropagation()}>
      <NotificationCard
        n={toast}
        onActivate={() => {
          hideToast()
          onActivate(toast)
        }}
        onDismiss={hideToast} // zamknięcie dymka zostawia powiadomienie w centrum
      />
    </div>
  )
}
