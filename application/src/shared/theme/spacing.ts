export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  ml: 20,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const screenPadding = {
  page: spacing.lg,
  cards: spacing.ml,
} as const;

export const safeAreaGap = {
  top: spacing.xs,
  bottomAction: spacing.sm,
  bottomContent: spacing.md,
} as const;
