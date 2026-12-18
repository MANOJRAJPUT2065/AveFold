import { useEffect, useMemo, useState } from 'react';
import { isWorkingTime, resolveTimeZone } from '../utils/time';

export function useLocalTime(timezone, workingHours) {
  const zone = useMemo(() => resolveTimeZone(timezone), [timezone]);
  const formatter = useMemo(() => new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hour: 'numeric', minute: '2-digit', hour12: true,
  }), [zone]);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer;
    function scheduleTick() {
      const delay = 60000 - (Date.now() % 60000);
      timer = window.setTimeout(() => {
        setNow(new Date());
        scheduleTick();
      }, delay);
    }
    scheduleTick();
    return () => window.clearTimeout(timer);
  }, []);

  return { time: formatter.format(now), timezone: zone, available: isWorkingTime(now, zone, workingHours) };
}
