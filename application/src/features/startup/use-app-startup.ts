import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

import { useAuthStore } from "@/features/auth/auth-store";
import { useLanguageStore } from "@/features/internationalization/language-store";

// The splash screen stays visible until the stored Access Token
// has been read and the stored language has been applied. It never waits for the server.
void SplashScreen.preventAutoHideAsync();

// Restores what the app remembers between launches, then reports when it can be shown.
// A restore that fails never keeps the app on the splash screen: the User starts signed out, or with the fallback language.
export function useAppStartup(): boolean {
  const [isReady, setIsReady] = useState(false);

  const restoreAuth = useAuthStore((state) => state.restore);
  const restoreLanguage = useLanguageStore((state) => state.restore);

  useEffect(() => {
    async function start() {
      const restores = [restoreAuth(), restoreLanguage()];
      const results = await Promise.allSettled(restores);

      for (const result of results) {
        if (result.status === "rejected") console.error("Failed to restore at startup", result.reason);
      }

      setIsReady(true);
      await SplashScreen.hideAsync();
    }

    void start();
  }, [restoreAuth, restoreLanguage]);

  return isReady;
}
