import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";

import { gradients } from "@/theme";

// The Home tab: for now only the forest background. Tabs stay mounted when left, so the status bar
// follows the focus: light on Home, dark on the cream screens. Dark is set explicitly because
// Android's default is light once another style has been applied.
export function HomeScreen() {
  const isFocused = useIsFocused();

  return (
    <View style={styles.container}>
      <StatusBar style={isFocused ? "light" : "dark"} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundImage: gradients.forest },
});
