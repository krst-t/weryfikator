/**
 * Czas w świecie gry. Wszystkie sprawy dzieją się w czwartek 17.12.2026, więc zegar systemu
 * startuje tego dnia w południe i płynie normalnie, niezależnie od prawdziwej daty.
 */
export const SHIFT_START = new Date(2026, 11, 17, 12, 0).getTime()

let offset = SHIFT_START - Date.now()

export const gameNow = () => Date.now() + offset
/** ustawia zegar: nowa zmiana (południe) albo wznowiona (czas z zapisu) */
export const setGameNow = (ms: number) => {
  offset = ms - Date.now()
}
