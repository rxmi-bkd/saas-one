import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";

import { gradients } from "@/shared/theme";

// The Home tab: for now only the forest background. Tabs stay mounted when left, so the light
// status bar is set only while Home is focused, or it would stay on the cream Profile tab.
export function HomeScreen() {
  const isFocused = useIsFocused();

  return <View style={styles.container}>{isFocused ? <StatusBar style="light" /> : null}</View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundImage: gradients.forest },
});
