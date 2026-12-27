// Ikony systemu w stylu Windows 11, rysowane w SVG (bez zewnętrznych plików).
import type { ReactNode } from 'react'
type P = { size?: number }

export function WindowsLogo({ size = 24, color }: P & { color?: string }) {
  const fill = color ?? 'url(#winlogo-g)'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="winlogo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a9bf0" />
          <stop offset="1" stopColor="#0067c0" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="10.6" height="10.6" fill={fill} />
      <rect x="12.4" y="1" width="10.6" height="10.6" fill={fill} />
      <rect x="1" y="12.4" width="10.6" height="10.6" fill={fill} />
      <rect x="12.4" y="12.4" width="10.6" height="10.6" fill={fill} />
    </svg>
  )
}

export function EdgeIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="edge-a" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
          <stop offset="0" stopColor="#0c59a4" />
          <stop offset="1" stopColor="#114a8b" />
        </linearGradient>
        <linearGradient id="edge-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#35c1f1" />
          <stop offset="0.5" stopColor="#1b9de2" />
          <stop offset="1" stopColor="#1595df" />
        </linearGradient>
        <linearGradient id="edge-c" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#66eb6e" />
          <stop offset="1" stopColor="#36c752" />
        </linearGradient>
      </defs>
      {/* dolna fala */}
      <path
        d="M40.6 34.3c-.6.3-1.2.6-1.9.8-2 .8-4.2 1.1-6.4 1.1-8.4 0-15.7-5.8-15.7-13.2 0-2.1 1.2-3.9 3-4.9-7.6.3-9.6 8.3-9.6 12.9 0 13.2 12.1 14.5 14.7 14.5 1.4 0 3.5-.4 4.8-.8l.2-.1c4.9-1.7 9-5 11.8-9.4.2-.4-.2-.9-.9-.9z"
        fill="url(#edge-a)"
      />
      {/* niebieski łuk */}
      <path
        d="M19.8 43.6c-1.6-1-3-2.3-4.1-3.8-4.4-6-3.1-14.4 2.9-18.8.6-.5 1.3-.8 2-1.2.5-.2 1-.5 1.6-.5-2.4.1-4.5 1.4-6 3.4-2.3 3.1-2.9 7-2.1 10.6.8 3.6 3.1 6.7 5.8 8.6.1.1-.1-.2-.1-.3z"
        fill="url(#edge-b)"
        opacity="0.9"
      />
      <path
        d="M28.5 27.5c-.2.3-.9.7-.9 1.6 0 .7.5 1.4 1.3 2 3.8 2.6 10.9 2.3 10.9 2.3 2.8 0 5.5-.8 7.9-2.2 0-.4.1-.8.1-1.2.3-5.9-1.9-9.7-2.7-11.2C40.1 9 30.6 3 22.5 3 9.6 3 2.6 11.8 2.3 19.5c.3-5.5 6.3-12.6 15.1-12.6 8.2 0 14.4 5.9 14.4 12.5 0 3.2-1.4 5.6-3.3 8.1z"
        fill="url(#edge-b)"
      />
      <path
        d="M17.4 6.9c-8.8 0-14.8 7.1-15.1 12.6v.4c0 6.6 2.6 12.7 7.4 17.2-1-3.5-.4-7.4 1.9-10.6 1.5-2 3.6-3.3 6-3.4 0 0 7.1-.4 7.1 7.9 0 .1 0 .1 0 0 2-2.5 3.3-4.9 3.3-8.1 0-6.6-6.2-12.5-14.4-12.5"
        fill="url(#edge-c)"
        opacity="0.95"
      />
    </svg>
  )
}

export function FolderIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="fold-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd75e" />
          <stop offset="1" stopColor="#f5b417" />
        </linearGradient>
      </defs>
      <path d="M4 11.5A3.5 3.5 0 0 1 7.5 8h10.2c1 0 1.9.4 2.5 1.1L23 12h17.5A3.5 3.5 0 0 1 44 15.5V36a3.5 3.5 0 0 1-3.5 3.5h-33A3.5 3.5 0 0 1 4 36z" fill="#e6a117" />
      <path d="M4 18.5A3.5 3.5 0 0 1 7.5 15h33a3.5 3.5 0 0 1 3.5 3.5V37a3.5 3.5 0 0 1-3.5 3.5h-33A3.5 3.5 0 0 1 4 37z" fill="url(#fold-front)" />
      <rect x="15" y="15" width="18" height="2.5" rx="1" fill="#3a8ee6" opacity="0.9" />
    </svg>
  )
}

export function ThisPcIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="pc-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4cc2ff" />
          <stop offset="1" stopColor="#0f6cbd" />
        </linearGradient>
      </defs>
      <rect x="4" y="7" width="40" height="27" rx="2.5" fill="#3b3b3b" />
      <rect x="6" y="9" width="36" height="23" rx="1" fill="url(#pc-screen)" />
      <path d="M19 34h10l1.5 5h-13z" fill="#8a8a8a" />
      <rect x="13" y="39" width="22" height="3" rx="1.5" fill="#6e6e6e" />
    </svg>
  )
}

export function RecycleBinIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="bin-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9dff2" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#f2f8fd" stopOpacity="0.95" />
          <stop offset="1" stopColor="#b3cde6" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="10" rx="15" ry="3.2" fill="#9fbad4" />
      <path d="M9 10l3.4 30.5c.2 1.6 1.6 2.8 3.2 2.8h16.8c1.6 0 3-1.2 3.2-2.8L39 10c-1.3 1.9-7.6 3.3-15 3.3S10.3 11.9 9 10z" fill="url(#bin-body)" stroke="#8fb0cf" strokeWidth="0.8" />
      <path d="M17 17l1.3 21M24 17.5V38.5M31 17l-1.3 21" stroke="#9dbbd8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/** Komunikator redakcji – aplikacja fikcyjnej redakcji, więc ma własny znak. */
export function MessengerIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="msg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0533a" />
          <stop offset="1" stopColor="#b3261e" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="9" fill="url(#msg-bg)" />
      <path d="M13 15.5A3.5 3.5 0 0 1 16.5 12h15a3.5 3.5 0 0 1 3.5 3.5v10a3.5 3.5 0 0 1-3.5 3.5H22l-6 5v-5h.5A3.5 3.5 0 0 1 13 25.5z" fill="#fff" />
      <path d="M18.5 20.5l3.6 3.6 7.4-7.4" stroke="#c0392b" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SettingsIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="set-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a7a7a" />
          <stop offset="1" stopColor="#3f3f3f" />
        </linearGradient>
      </defs>
      <path
        d="M27.3 4.5l1.2 5a15.6 15.6 0 0 1 3.9 2.3l4.9-1.6 3.3 5.7-3.8 3.5c.2.9.3 1.8.3 2.7s-.1 1.8-.3 2.7l3.8 3.5-3.3 5.7-4.9-1.6c-1.1 1-2.5 1.7-3.9 2.3l-1.2 5h-6.6l-1.2-5a15.6 15.6 0 0 1-3.9-2.3l-4.9 1.6-3.3-5.7 3.8-3.5a13 13 0 0 1 0-5.4l-3.8-3.5 3.3-5.7 4.9 1.6c1.1-1 2.5-1.7 3.9-2.3l1.2-5z"
        fill="url(#set-g)"
        transform="translate(0 3)"
      />
      <circle cx="24" cy="25" r="6.5" fill="#f3f3f3" />
      <circle cx="24" cy="25" r="3.2" fill="#0f6cbd" />
    </svg>
  )
}

export function NotepadIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="9" y="7" width="30" height="36" rx="3" fill="#fff" stroke="#c7c7c7" />
      <rect x="9" y="7" width="30" height="7" rx="3" fill="#2c8fe0" />
      <path d="M15 21h18M15 26.5h18M15 32h12" stroke="#7a7a7a" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 4v6M20 4v6M26 4v6M32 4v6" stroke="#555" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function MailIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="5" y="11" width="38" height="28" rx="4" fill="#1b6ec2" />
      <path d="M7 14l17 14 17-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

export function PhoneIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="6" y="10" width="30" height="22" rx="3" fill="#6aa9e0" />
      <rect x="9" y="13" width="24" height="16" fill="#dcecfa" />
      <rect x="25" y="14" width="17" height="29" rx="3.5" fill="#2b4a78" />
      <rect x="27.5" y="18" width="12" height="19" fill="#9fd0ff" />
    </svg>
  )
}

export function CalculatorIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="9" y="5" width="30" height="38" rx="4" fill="#3a3a3a" />
      <rect x="13" y="9" width="22" height="8" rx="1.5" fill="#cfe7f9" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={13 + c * 8} y={21 + r * 7} width="6" height="5" rx="1" fill={c === 2 && r === 2 ? '#0f6cbd' : '#8a8a8a'} />
        )),
      )}
    </svg>
  )
}

/** Narzędzie Wycinanie: nożyczki na zaznaczonym prostokącie. */
export function SnipIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="5" y="9" width="38" height="30" rx="5" fill="#fff" stroke="#c42b6c" strokeWidth="2.5" strokeDasharray="5 3.5" />
      <circle cx="17" cy="31" r="4.5" fill="none" stroke="#c42b6c" strokeWidth="3" />
      <circle cx="31" cy="31" r="4.5" fill="none" stroke="#c42b6c" strokeWidth="3" />
      <path d="M20 28 L31 14 M28 28 L17 14" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function PhotosIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="ph-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5ec2ff" />
          <stop offset="1" stopColor="#1a73d9" />
        </linearGradient>
      </defs>
      <rect x="5" y="9" width="38" height="30" rx="4" fill="url(#ph-g)" />
      <circle cx="32" cy="18" r="3.5" fill="#ffe27a" />
      <path d="M5 34l11-11 9 9 5-5 13 11v.5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#0b4f9c" opacity="0.85" />
    </svg>
  )
}

export function TaskManagerIcon({ size = 24 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="4" y="7" width="40" height="34" rx="5" fill="#0f6cbd" />
      <rect x="8" y="11" width="32" height="26" rx="2" fill="#eaf4fc" />
      <path d="M10 27h6l4-10 6 16 4-9 2 3h6" stroke="#0f6cbd" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function UserAvatar({ size = 32 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <circle cx="24" cy="24" r="24" fill="#c6c6c6" />
      <circle cx="24" cy="19" r="8" fill="#f5f5f5" />
      <path d="M9.5 39.5C11.8 32.8 17.4 29 24 29s12.2 3.8 14.5 10.5A23.9 23.9 0 0 1 24 48a23.9 23.9 0 0 1-14.5-8.5z" fill="#f5f5f5" />
    </svg>
  )
}

// ---------- ikony liniowe (Fluent, monochromatyczne) ----------
type L = { size?: number; color?: string }
const line = (size: number, color: string, d: ReactNode) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
)

export const SearchGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="6.5" cy="6.5" r="4.5" /><path d="M10 10l4.5 4.5" /></>)

export const TaskViewGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="1.5" y="3" width="8" height="10" rx="1" /><path d="M11.5 4.5h2a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2" /></>)

/** Wi-Fi z siłą sygnału 1–4 (brakujące łuki są przygaszone, jak w Windows 11) i opcjonalną kłódką. */
export const WifiGlyph = ({ size = 16, color = 'currentColor', level = 4, lock = false }: L & { level?: number; lock?: boolean }) =>
  line(
    size,
    color,
    <>
      <path d="M1.5 6a9.2 9.2 0 0 1 13 0" opacity={level >= 4 ? 1 : 0.3} />
      <path d="M3.7 8.4a6.1 6.1 0 0 1 8.6 0" opacity={level >= 3 ? 1 : 0.3} />
      <path d="M5.9 10.7a3 3 0 0 1 4.2 0" opacity={level >= 2 ? 1 : 0.3} />
      <circle cx="8" cy="13" r="0.6" fill={color} />
      {lock && <><rect x="11" y="11" width="4.2" height="3.6" rx="0.6" fill={color} stroke="none" /><path d="M11.9 11v-.9a1.2 1.2 0 0 1 2.4 0v.9" strokeWidth="0.9" /></>}
    </>,
  )

/** Brak internetu: globus z przekreśleniem (ikona zasobnika przy wyłączonym Wi-Fi). */
export const NoInternetGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="7" cy="8" r="5.5" /><path d="M1.5 8h11M7 2.5c-1.8 1.6-1.8 9.4 0 11M7 2.5c1.8 1.6 1.8 9.4 0 11" /><circle cx="12.5" cy="12.5" r="2.8" fill="#fff" stroke="none" /><path d="M11.2 11.2l2.6 2.6M13.8 11.2l-2.6 2.6" /></>)

export const AirplaneGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M7 1.8c0-.6.4-1 1-1s1 .4 1 1V6l5.5 3.2v1.5L9 9v3.4l1.6 1.3v1.2L8 14.2l-2.6.7v-1.2L7 12.4V9l-5.5 1.7V9.2L7 6z" />)

export const BluetoothGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M4.5 5l7 6-3.5 3.5V1.5L11.5 5l-7 6" />)

export const LeafGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M3 13c0-6 4-10 11-10.5C13.5 9.5 9.5 13 3 13z" /><path d="M3 13l6-6" /></>)

export const NightLightGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="8" cy="8" r="3" /><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1" /></>)

export const SunGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="8" cy="8" r="2.8" /><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1" /></>)

export const PencilGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M10.5 2.5l3 3L5 14H2v-3z" /><path d="M9 4l3 3" /></>)

export const GearGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="8" cy="8" r="2.2" /><path d="M6.8 1.5h2.4l.4 1.7 1.2.7 1.7-.5 1.2 2.1-1.3 1.2v1.4l1.3 1.2-1.2 2.1-1.7-.5-1.2.7-.4 1.7H6.8l-.4-1.7-1.2-.7-1.7.5-1.2-2.1 1.3-1.2V7.3L2.3 6.1l1.2-2.1 1.7.5 1.2-.7z" /></>)

export const BackGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M13.5 8h-11M6.5 4l-4 4 4 4" />)

export const CloseGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />)

export const PinGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M9.5 2l4.5 4.5-1.5.7-2.6 2.6-.4 3L4 7.3l3-.4L9.2 4zM6.5 9.5L2 14" />)

export const UnpinGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M9.5 2l4.5 4.5-1.5.7-2.6 2.6-.4 3L4 7.3l3-.4L9.2 4zM6.5 9.5L2 14" /><path d="M1.5 1.5l13 13" /></>)

export const MinimizeGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M2.5 8h11" />)

export const MaximizeGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />)

export const RestoreDownGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="2" y="5" width="9" height="9" rx="1.5" /><path d="M5 2.5h6a2.5 2.5 0 0 1 2.5 2.5v6" /></>)

export const ChevronDownGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M4 6l4 4 4-4" />)

export const BellOffGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M4 11V7a4 4 0 0 1 6.8-2.9M12 6.5V11l1.2 1.5H4.5" /><path d="M6.5 13.5a1.6 1.6 0 0 0 3 0" /><path d="M1.5 1.5l13 13" /></>)

export const UsbGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="5" y="6" width="6" height="8.5" rx="1" /><path d="M6 6V1.5h4V6M7 3.5h.01M9 3.5h.01" /></>)

export function ShieldIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <path d="M8 1l5.5 2v4.2c0 3.6-2.4 6.4-5.5 7.8C4.9 13.6 2.5 10.8 2.5 7.2V3z" fill="#2b7cd3" />
      <path d="M8 1l5.5 2v4.2c0 3.6-2.4 6.4-5.5 7.8z" fill="#1f5fae" />
      <path d="M5.3 8l1.9 1.9 3.6-3.8" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Głośnik: 0 = wyciszony (×), 1–3 = liczba łuków. */
export const VolumeGlyph = ({ size = 16, color = 'currentColor', level = 3 }: L & { level?: number }) =>
  line(
    size,
    color,
    <>
      <path d="M2 6h2.5L8 3v10l-3.5-3H2z" />
      {level === 0 && <path d="M10.5 6l3.5 4M14 6l-3.5 4" />}
      {level >= 1 && <path d="M10.2 6.5a2 2 0 0 1 0 3" />}
      {level >= 2 && <path d="M11.6 5a4.2 4.2 0 0 1 0 6" />}
      {level >= 3 && <path d="M13 3.5a6.3 6.3 0 0 1 0 9" />}
    </>,
  )

/** Bateria z wypełnieniem odpowiadającym procentowi naładowania. */
export const BatteryGlyph = ({ size = 16, color = 'currentColor', percent = 70, saver = false }: L & { percent?: number; saver?: boolean }) =>
  line(
    size,
    color,
    <>
      <rect x="1" y="4.5" width="12.5" height="7" rx="1.5" />
      <path d="M15 7v2" />
      <rect x="2.5" y="6" width={Math.max(0.6, 9.5 * (percent / 100))} height="4" rx="0.5" fill={percent <= 10 ? '#c42b1c' : color} stroke="none" />
      {saver && <path d="M6 10.2c0-2.6 1.7-4.3 4.6-4.5-.2 2.9-1.9 4.5-4.6 4.5zM6 10.2l2.3-2.3" stroke="#fff" strokeWidth="0.9" />}
    </>,
  )

export const BellGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M4 11V7a4 4 0 0 1 8 0v4l1.2 1.5H2.8z" /><path d="M6.5 13.5a1.6 1.6 0 0 0 3 0" /></>)

export const ChevronUpGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M4 10l4-4 4 4" />)

export const ChevronRightGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M6 4l4 4-4 4" />)

export const PowerGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M8 1.5v6" /><path d="M4.5 3.8a5.5 5.5 0 1 0 7 0" /></>)

export const SleepGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5z" />)

export const RestartGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M13.5 8A5.5 5.5 0 1 1 11 3.4" /><path d="M11.5 1v3h-3" /></>)

export const AccessibilityGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="8" cy="2.8" r="1.2" /><path d="M2.5 5.5L8 6.5l5.5-1M8 6.5v3.5l-2.5 4.5M8 10l2.5 4.5" /></>)

export const ViewGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="2" y="2" width="5" height="5" rx="0.8" /><rect x="9" y="2" width="5" height="5" rx="0.8" /><rect x="2" y="9" width="5" height="5" rx="0.8" /><rect x="9" y="9" width="5" height="5" rx="0.8" /></>)

export const SortGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <path d="M4.5 2.5v11M2 11l2.5 2.5L7 11M9 4h5M9 7.5h4M9 11h3" />)

export const RefreshGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M13.5 8A5.5 5.5 0 1 1 11 3.4" /><path d="M11.5 1v3h-3" /></>)

export const UndoGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M5 2.5L2 5.5l3 3" /><path d="M2 5.5h7.5a4.5 4.5 0 0 1 0 9H6" /></>)

export const NewGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><circle cx="8" cy="8" r="6.5" /><path d="M8 5v6M5 8h6" /></>)

export const DisplayGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="1.5" y="2.5" width="13" height="9" rx="1" /><path d="M5.5 14h5M8 11.5V14" /></>)

export const BrushGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><path d="M14 2L8 9.5" /><path d="M6.8 8.6c-1.8 0-3 1.4-3 3.1 0 1-.6 1.8-1.8 2.3 3.5.7 6.4-.4 6.4-3.2z" /></>)

export const TerminalGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" /><path d="M4.5 6.5L6.5 8.5 4.5 10.5M8 10.5h3.5" /></>)

export const MoreOptionsGlyph = ({ size = 16, color = 'currentColor' }: L) =>
  line(size, color, <><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" /><path d="M6 8h4.5M8.5 6l2 2-2 2" /></>)
