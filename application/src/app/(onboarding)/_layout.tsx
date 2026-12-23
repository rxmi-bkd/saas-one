import { type NativeStackNavigationOptions, Stack, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";

import { palette } from "@/theme";

// Keeps Welcome under a step opened directly, so its back button always has somewhere to go.
export const unstable_settings = { anchor: "welcome" };

// Every step but Welcome. The anchor only covers a link that starts the app: these also cover one followed while the
// app is open. Going from step to step changes nothing, since Welcome is then already below.
const STEPS_ABOVE_WELCOME = [
  "interests",
  "gender",
  "age-range",
  "knowledge-level",
  "daily-goal",
  "reminder",
  "goal-motivation",
  "onboarding-sign-up",
  "commitment",
];

// The steps draw under a transparent header that holds only the back button: their question stays in the page.
// Onboarding stays mounted under Sign in, so the status bar follows the focus: light on the forest pages, dark
// once a cream one covers them.
export default function OnboardingLayout() {
  const { t } = useTranslation();
  const isFocused = useIsFocused();

  const screenOptions: NativeStackNavigationOptions = {
    headerTransparent: true,
    headerShadowVisible: false,
    headerTintColor: palette.cream50,
    // Empty rather than left out, which would show the route name.
    title: "",
    headerBackButtonDisplayMode: "minimal",
    headerBackTitle: t("common.back"),
    // Seen behind a step that has nothing to draw: without it, the cream back button would be lost on white.
    contentStyle: { backgroundColor: palette.forest700 },
  };

  return (
    <>
      <StatusBar style={isFocused ? "light" : "dark"} />
      <Stack screenOptions={screenOptions}>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        {STEPS_ABOVE_WELCOME.map((step) => (
          <Stack.Screen key={step} name={step} unstable_requiredScreensBelow={["welcome"]} />
        ))}
      </Stack>
    </>
  );
}
