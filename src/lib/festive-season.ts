import { useEffect, useState } from "react";

export const FESTIVE_SEASON_END = Date.UTC(2027, 0, 4, 0, 0, 0);

export function isFestiveSeasonActive(now: Date | number = Date.now()): boolean {
  const timestamp = typeof now === "number" ? now : now.getTime();
  return timestamp < FESTIVE_SEASON_END;
}

export function useFestiveSeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const refresh = () => setActive(isFestiveSeasonActive());
    refresh();
    const interval = window.setInterval(refresh, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  return active;
}