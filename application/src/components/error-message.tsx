import { Text } from "@/components/text";
import { useAnnouncement } from "@/hooks/use-announcement";
import { palette } from "@/theme";

type ErrorMessageProps = {
  message: string;
  // The color of the page behind the message.
  background?: "cream" | "forest";
};

const colors: Record<NonNullable<ErrorMessageProps["background"]>, string> = {
  cream: palette.danger600,
  forest: palette.danger300,
};

// Why a request failed. Screen readers announce it when it appears or changes.
export function ErrorMessage({ message, background = "cream" }: ErrorMessageProps) {
  useAnnouncement(message);

  return (
    <Text
      variant="caption"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={{ textAlign: "center", color: colors[background] }}
    >
      {message}
    </Text>
  );
}
