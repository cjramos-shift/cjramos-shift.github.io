import { useEffect, useState } from 'react';

const ONE_MINUTE = 60_000;

// ND-11: re-renders once per minute, aligned to the start of each minute.
export function useCurrentMinute() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timerId;
    function scheduleNextTick() {
      const millisecondsToNextMinute = ONE_MINUTE - (Date.now() % ONE_MINUTE);
      timerId = window.setTimeout(() => {
        setNow(new Date());
        scheduleNextTick();
      }, millisecondsToNextMinute);
    }
    scheduleNextTick();
    return () => window.clearTimeout(timerId);
  }, []);

  return now;
}
