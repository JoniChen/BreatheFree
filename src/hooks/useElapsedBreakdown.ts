import { useEffect, useState } from 'react';

import { getElapsedBreakdown } from '@/src/lib/calculations';

export function useElapsedBreakdown(quitDateTime: string) {
  const [breakdown, setBreakdown] = useState(() => getElapsedBreakdown(quitDateTime));

  useEffect(() => {
    const id = setInterval(() => {
      setBreakdown(getElapsedBreakdown(quitDateTime));
    }, 1000);
    return () => clearInterval(id);
  }, [quitDateTime]);

  return breakdown;
}
