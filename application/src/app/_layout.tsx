import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { queryClient } from "@/api/query-client";
import { useAuthStore } from "@/features/auth/auth-store";
import { useAppStartup } from "@/features/startup/use-app-startup";

export default function RootLayout() {
  const isReady = useAppStartup();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Nothing to show yet: the splash screen is still covering the app.
  if (!isReady) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <KeyboardProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={isAuthenticated} redirectTo={"/welcome"}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="(onboarding)" />
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </KeyboardProvider>
    </QueryClientProvider>
  );
}
