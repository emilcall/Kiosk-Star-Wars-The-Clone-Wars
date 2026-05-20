import { useEffect, useState } from 'react';


export function useInactivityTimer(
  timeoutSeconds: number,
  onTimeout: () => void,
  enabled = true,
): number {
  const [remaining, setRemaining] = useState(timeoutSeconds);

  useEffect(() => {
    if (!enabled) {
      setRemaining(timeoutSeconds);
      return;
    }

    let deadlineMs = Date.now() + timeoutSeconds * 1000;
    let rafId: number;

    const tick = () => {
      const left = Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        onTimeout();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const handleActivity = () => {
      deadlineMs = Date.now() + timeoutSeconds * 1000;
      setRemaining(timeoutSeconds);
    };

    const events = [
      'mousedown',
      'mousemove',
      'keydown',
      'touchstart',
      'touchmove',
      'click',
      'scroll',
    ] as const;

    events.forEach((e) => window.addEventListener(e, handleActivity, { passive: true }));
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      events.forEach((e) => window.removeEventListener(e, handleActivity));
    };
  }, [timeoutSeconds, onTimeout, enabled]);

  return remaining;
}
