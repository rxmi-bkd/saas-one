import { Stack } from "expo-router";

// Keeps the tabs under a screen opened directly, so its back button always has somewhere to go.
export const unstable_settings = { anchor: "(tabs)" };

const screenOptions = { headerShown: false };

// The signed-in area: the tabs.
export default function AppLayout() {
  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
