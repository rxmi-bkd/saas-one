import type { ReactNode } from "react";
import { Modal, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon";
import { palette, pressedOpacity, radii, shadows, spacing, withOpacity } from "@/theme";

type ModalCardProps = {
  visible: boolean;
  // What a screen reader says for the cross.
  closeLabel: string;
  // Called by the cross, Android's back button and the escape gesture of VoiceOver.
  onClose: () => void;
  children: ReactNode;
};

const CLOSE_BUTTON_SIZE = 48;
const MAX_WIDTH = 480;

// A cream card over the dimmed page, with a cross to close it. Its content scrolls when it is taller than the screen.
export function ModalCard({ visible, closeLabel, onClose, children }: ModalCardProps) {
  // Read outside the Modal, which is a window of its own.
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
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
            outlineWidth: 2,
            outlineOffset: 3,
            outlineColor: withOpacity(palette.gold300, 0.7),
            boxShadow: shadows.overlay,
          }}
        >
          <ScrollView
            alwaysBounceVertical={false}
            style={{ flexGrow: 0, borderRadius: radii["3xl"] }}
            contentContainerStyle={{
              paddingTop: spacing["2xl"],
              paddingHorizontal: spacing.xl,
              paddingBottom: spacing.xl,
            }}
          >
            {children}
          </ScrollView>

          {/* Its background hides the text that scrolls under it. */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            onPress={onClose}
            style={({ pressed }) => ({
              position: "absolute",
              top: spacing["2xs"],
              right: spacing["2xs"],
              width: CLOSE_BUTTON_SIZE,
              height: CLOSE_BUTTON_SIZE,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: radii.full,
              backgroundColor: palette.cream50,
              opacity: pressed ? pressedOpacity : 1,
            })}
          >
            <Icon name="cross" size={20} color={palette.inkMuted} />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
