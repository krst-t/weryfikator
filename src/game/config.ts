/** Ustawienia rozgrywki. Uzgodnione założenia projektu. */
export const GAME_CONFIG = {
  /** grupa docelowa: technikum i dorośli */
  audience: 'technikum/dorośli',
  /** ile spraw losujemy na jedną zmianę (rozgrywkę); pula jest dużo większa */
  casesPerShift: 6,
  /** docelowa wielkość puli spraw, żeby kolejne rozgrywki się nie powtarzały */
  targetPoolSize: 40,
  /** odsetek spraw prawdziwych w losowanym zestawie */
  trueShare: 0.3,
  /** presja czasu: licznik wirusowości włączony */
  timePressure: true,
} as const
