/** Основные настройки игры. */
export const GAME_CONFIG = {
  /** Варианты размера поля в попапе перед игрой. Первый выбран сразу. */
  cellCountOptions: [200, 300, 400],
  /** Границы для своего числа клеток. */
  minCellCount: 10,
  maxCellCount: 1000,
  durationMs: 30 * 60 * 1000,
  /** Имя генератора из services/field/index.ts */
  fieldGenerator: 'blob',
} as const
