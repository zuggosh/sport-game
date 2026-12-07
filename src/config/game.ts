/** Основные настройки игры. */
export const GAME_CONFIG = {
  cellCount: 200,
  durationMs: 30 * 60 * 1000,
  /** Имя генератора из services/field/index.ts */
  fieldGenerator: 'blob',
} as const
