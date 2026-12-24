import type { ReactNode } from "react";
import { Modal, ScrollView, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CrossButton } from "@/components/cross-button";
import { palette, radii, rings, shadows, spacing, withOpacity } from "@/theme";

type ModalCardProps = {
  visible: boolean;
  // What a screen reader says for the cross. Without it the card has no cross, and its content must offer a way to close.
  closeLabel?: string;
  // Called by the cross, Android's back button and the escape gesture of VoiceOver.
  onClose: () => void;
  children: ReactNode;
};

const MAX_WIDTH = 480;

// A cream card over the dimmed page, usually with a cross to close it. Its content scrolls when it is taller than the screen.
export function ModalCard({ visible, closeLabel, onClose, children }: ModalCardProps) {
  // Read outside the Modal, which is a window of its own.
  const insets = useSafeAreaInsets();
  const isMotionReduced = useReducedMotion();

  return (
    <Modal
      visible={visible}
      transparent
      animationType={isMotionReduced ? "none" : "fade"}
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.md,
          paddingHorizontal: spacing["2xl"],
          backgroundColor: withOpacity(palette.forest900, 0.7),
        }}
      >
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={onClose}
          style={{
            flexShrink: 1,
            width: "100%",
            maxWidth: MAX_WIDTH,
            borderRadius: radii["3xl"],
            backgroundColor: palette.cream50,
            ...rings.cream,
            boxShadow: shadows.overlay,
          }}
        >
          <ScrollView
            alwaysBounceVertical={false}
            // Android draws its bar on a card that fits too, as a grey stripe along the edge.
            showsVerticalScrollIndicator={false}
            style={{ flexGrow: 0, borderRadius: radii["3xl"] }}
            contentContainerStyle={{
              paddingTop: spacing["2xl"],
              paddingHorizontal: spacing.xl,
              paddingBottom: spacing.xl,
            }}
          >
            {children}
          </ScrollView>

          {closeLabel !== undefined ? (
            <View style={{ position: "absolute", top: spacing["2xs"], right: spacing["2xs"] }}>
              <CrossButton label={closeLabel} onPress={onClose} />
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
