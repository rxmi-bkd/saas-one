import { useIsFocused } from "expo-router";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, ScrollView } from "react-native";

import { mapApiError } from "@/api/errors/classify-api-error";
import { Button } from "@/components/button";
import { ErrorMessage } from "@/components/error-message";
import { palette, spacing } from "@/theme";

type ProphetStoriesError = "network" | "other";

type ProphetStoriesStatusProps = {
  error: Error | null;
  // Whether loading has already failed once, even if it is running again.
  hasFailed: boolean;
  isLoading: boolean;
  onRetry: () => void;
};

function toProphetStoriesError(error: unknown): ProphetStoriesError {
  return mapApiError<ProphetStoriesError>(error, { network: "network" }, "other");
}

// Takes the place of the path until the Prophet Stories are loaded: a spinner, then what went wrong if they are not.
export function ProphetStoriesStatus({ error, hasFailed, isLoading, onRetry }: ProphetStoriesStatusProps) {
  const { t } = useTranslation();
  // Another tab may be open: the failure waits for Home, or screen readers would announce it over that tab.
  const isFocused = useIsFocused();

  // While a retry runs, the button stays and shows the progress, so that a screen reader does not lose its place.
  const content = hasFailed ? (
    <>
      {error !== null && isFocused ? (
        <ErrorMessage background="forest" message={t(`home.errors.${toProphetStoriesError(error)}`)} />
      ) : null}
      <Button variant="gold" label={t("home.retry")} loading={isLoading} onPress={onRetry} />
    </>
  ) : (
    <ActivityIndicator size="large" color={palette.gold300} accessible accessibilityLabel={t("home.loading")} />
  );

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center", gap: spacing.lg, padding: spacing.xl }}
    >
      {content}
    </ScrollView>
  );
}
