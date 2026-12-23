import { View, type ViewStyle } from "react-native";

import { Icon, type IconName } from "@/components/icon";
import { gradients, palette, radii, raisedShadow, withOpacity } from "@/theme";

type RoundBadgeProps = {
  variant: "success" | "danger";
  icon: IconName;
};

const HALO_SIZE = 104;
const DISC_SIZE = 72;
const ICON_SIZE = 34;

const variants: Record<RoundBadgeProps["variant"], { halo: ViewStyle; disc: ViewStyle; iconColor: string }> = {
  success: {
    halo: { backgroundColor: withOpacity(palette.gold300, 0.3) },
    disc: {
      backgroundImage: gradients.forest,
      boxShadow: raisedShadow(palette.forest800, 0.2),
    },
    iconColor: palette.gold300,
  },
  danger: {
    halo: { backgroundColor: withOpacity(palette.danger700, 0.1) },
    disc: {
      backgroundImage: gradients.danger,
      boxShadow: raisedShadow(palette.danger800, 0.2),
    },
    iconColor: palette.cream50,
  },
};

// A large icon on a disc with a soft halo, at the top of a screen.
export function RoundBadge({ variant, icon }: RoundBadgeProps) {
  const { halo, disc, iconColor } = variants[variant];
  const haloStyle: ViewStyle = {
    width: HALO_SIZE,
    height: HALO_SIZE,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    ...halo,
  };
  const discStyle: ViewStyle = {
    width: DISC_SIZE,
    height: DISC_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    ...disc,
  };

  return (
    <View style={haloStyle}>
      <View style={discStyle}>
        <Icon name={icon} size={ICON_SIZE} color={iconColor} />
      </View>
    </View>
  );
}
