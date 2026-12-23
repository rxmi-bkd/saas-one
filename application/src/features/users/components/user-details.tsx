import { useIsFocused } from "expo-router";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, View } from "react-native";

import { mapApiError } from "@/api/errors/classify-api-error";
import { ErrorMessage } from "@/components/error-message";
import { Text } from "@/components/text";
import { TextButton } from "@/features/users/components/text-button";
import { useCurrentUser } from "@/features/users/use-current-user";
import { palette, spacing } from "@/theme";

type UserDetailsError = "network" | "other";

function toUserDetailsError(error: unknown): UserDetailsError {
  return mapApiError<UserDetailsError>(error, { network: "network" }, "other");
}

function Loading() {
  const { t } = useTranslation();

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
      <ActivityIndicator size="small" color={palette.forest600} />
      <Text variant="body" style={{ flexShrink: 1, color: palette.inkMuted }}>
        {t("profile.details.loading")}
      </Text>
    </View>
  );
}

// The User's email, or what became of the request for it. Details already loaded stay visible when a refresh fails.
export function UserDetails() {
  const { t } = useTranslation();
  const { data: user, error, isPending, errorUpdateCount, refetch } = useCurrentUser();
  // The tabs are all mounted at startup: the failure waits for its tab to open, or screen readers would announce it
  // over another one.
  const isFocused = useIsFocused();

  if (user !== undefined) {
    return (
      <Text variant="body" numberOfLines={1} style={{ color: palette.inkMuted }}>
        {user.email}
      </Text>
    );
  }

  // The error itself is gone while a retry runs. The button stays, so that a screen reader does not lose its place.
  const hasFailed = errorUpdateCount > 0;

  return (
    <View>
      {isPending ? <Loading /> : null}
      {error !== null && isFocused ? (
        <ErrorMessage message={t(`profile.details.errors.${toUserDetailsError(error)}`)} />
      ) : null}
      {hasFailed ? (
        <TextButton
          variant="forest"
          label={t("profile.details.retry")}
          accessibilityState={{ busy: isPending }}
          disabled={isPending}
          onPress={() => void refetch()}
        />
      ) : null}
    </View>
  );
}
