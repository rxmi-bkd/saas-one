import { StyleSheet, Text } from "react-native";

import { fontSizes, fonts, lineHeights, palette } from "@/shared/theme";

type ScreenTitlesProps = {
  title: string;
  align?: "left" | "center";
};

// The title of a cream page.
export function ScreenTitles({ title, align = "left" }: ScreenTitlesProps) {
  const alignStyle = { textAlign: align };
  const titleStyle = [styles.title, alignStyle];

  return (
    <Text accessibilityRole="header" style={titleStyle}>
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.serif,
    fontSize: fontSizes["4xl"],
    lineHeight: lineHeights["4xl"],
    color: palette.forest700,
  },
});
