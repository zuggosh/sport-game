export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** Остаток округляется вверх, прошедшее время вниз: вместе они всегда дают 30:00. */
export const formatRemaining = (ms: number) => formatTime(Math.ceil(ms / 1000))
export const formatElapsed = (ms: number) => formatTime(Math.floor(ms / 1000))

export function formatDate(timestamp: number, locale: string): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' })
    .format(timestamp)
    .replace(/\s*г\.$/, '')
}
