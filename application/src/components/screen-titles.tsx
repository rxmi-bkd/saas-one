import { Text } from "@/components/text";
import { palette } from "@/theme";

type ScreenTitlesProps = {
  title: string;
  align?: "left" | "center";
};

// The title of a cream page.
export function ScreenTitles({ title, align = "left" }: ScreenTitlesProps) {
  return (
    <Text variant="title" accessibilityRole="header" style={{ textAlign: align, color: palette.forest700 }}>
      {title}
    </Text>
  );
}
