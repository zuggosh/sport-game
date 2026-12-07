import { useEffect } from 'react'

/** Не даёт экрану погаснуть, пока `active`. Если браузер так не умеет, ничего не делает. */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let stopped = false

    // Браузер снимает блокировку, когда приложение сворачивают, поэтому берём её снова.
    const request = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const next = await navigator.wakeLock.request('screen')
        if (stopped) void next.release()
        else lock = next
      } catch {
        // Например, включён режим энергосбережения.
      }
    }

    void request()
    document.addEventListener('visibilitychange', request)
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', request)
      void lock?.release()
    }
  }, [active])
}
