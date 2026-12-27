/** Położenie Słońca (uproszczone wzory astronomiczne, dokładność ok. 1°), do strony SunCalc. */
const RAD = Math.PI / 180
/** Kamieniec Nadrzeczny leży w środkowej Polsce */
const LAT = 51.4
const LON = 20.6

/** przesunięcie czasu w Polsce: czas letni od ostatniej niedzieli marca do ostatniej niedzieli października */
function offsetHours(date: Date): number {
  const lastSunday = (month: number) => {
    const d = new Date(Date.UTC(date.getUTCFullYear(), month + 1, 0))
    return Date.UTC(date.getUTCFullYear(), month, d.getUTCDate() - d.getUTCDay())
  }
  const t = date.getTime()
  return t >= lastSunday(2) && t < lastSunday(9) ? 2 : 1
}

/** `date` 'RRRR-MM-DD', `hour` w czasie polskim. Azymut od północy zgodnie z ruchem wskazówek zegara, w stopniach. */
export function sunPosition(date: string, hour: number): { altitude: number; azimuth: number } {
  const day = new Date(`${date}T00:00:00Z`)
  const utc = hour - offsetHours(day)
  const n = day.getTime() / 86400000 + utc / 24 - 10957.5 // dni od J2000
  const L = (280.46 + 0.9856474 * n) % 360
  const g = ((357.528 + 0.9856003 * n) % 360) * RAD
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD
  const eps = 23.439 * RAD
  const decl = Math.asin(Math.sin(eps) * Math.sin(lambda))
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / RAD
  const gmst = (280.46061837 + 360.98564736629 * n) % 360
  const H = ((((gmst + LON - ra) % 360) + 540) % 360 - 180) * RAD
  const lat = LAT * RAD
  const altitude = Math.asin(Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(H)) / RAD
  const azimuth = (Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat) - Math.tan(decl) * Math.cos(lat)) / RAD + 180) % 360
  return { altitude, azimuth }
}

const DIRS = ['północ', 'północny wschód', 'wschód', 'południowy wschód', 'południe', 'południowy zachód', 'zachód', 'północny zachód']
export const direction = (azimuth: number) => DIRS[Math.round((((azimuth % 360) + 360) % 360) / 45) % 8]
