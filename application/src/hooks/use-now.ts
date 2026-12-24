import { useEffect, useState } from "react";
import { AppState } from "react-native";

const REFRESH_INTERVAL = 30_000;

// The current time in milliseconds, for what a page computes from the clock. It is refreshed every 30 seconds, and when
// the app returns to the foreground, because timers do not run in the background.
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    const subscription = AppState.addEventListener("change", (status) => {
      if (status === "active") refresh();
    });
    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, []);

  return now;
}
