import { BluetoothGlyph, ShieldIcon, UsbGlyph } from '../icons'
import { useSystem } from '../system/state'

/** Wysuwany panel „Pokaż ukryte ikony” (strzałka ^ w zasobniku). */
export function HiddenIcons({ onOpenSettings, onOpenQuick }: { onOpenSettings: () => void; onOpenQuick: () => void }) {
  const sys = useSystem()
  return (
    <div className="hidden-icons" onMouseDown={(e) => e.stopPropagation()}>
      <button className="tray-mini tip tip-up" data-tip="Zabezpieczenia Windows — nie są wymagane żadne akcje." onClick={onOpenSettings}>
        <ShieldIcon size={16} />
      </button>
      {sys.bluetooth && (
        <button className="tray-mini tip tip-up" data-tip="Urządzenia Bluetooth" onClick={onOpenQuick}>
          <BluetoothGlyph size={16} color="#0067c0" />
        </button>
      )}
      <button className="tray-mini tip tip-up" data-tip="Bezpieczne usuwanie sprzętu i wysuwanie nośników">
        <UsbGlyph size={16} />
      </button>
    </div>
  )
}
