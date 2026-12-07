import { useEffect, useState } from 'react'

/** Текущее время, обновляется несколько раз в секунду, пока `active`. */
export function useNow(active: boolean): number {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    if (!active) return
    const update = () => setNow(Date.now())
    update()
    const timer = setInterval(update, 250)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [active])

  return now
}
