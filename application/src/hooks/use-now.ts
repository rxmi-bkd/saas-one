import { useEffect, useState } from "react";
import { AppState } from "react-native";

const REFRESH_INTERVAL = 30_000;

// The current time, for what a screen computes from the clock. It is refreshed at least every 30 seconds, and as soon
// as the app returns to the foreground, because timers stop in the background. It can be a little late.
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refresh();
    });

    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, []);

  return now;
}
