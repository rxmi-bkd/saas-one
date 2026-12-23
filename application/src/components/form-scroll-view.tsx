import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Room kept under the focused field: its error, or a submit button that follows it. It does not grow with the text
// size, so that the field itself always fits on a small screen. It must stay below what every form has under its
// last field, because iOS would scroll past the end.
const SPACE_BELOW_FOCUSED_FIELD = 96;

type FormScrollViewProps = {
  children: ReactNode;
  // Must include the bottom safe area in its padding.
  contentStyle: ViewStyle;
  style?: ViewStyle;
  // What the keyboard does to content that leaves free space: "stay" keeps it in place, "reflow" gives it only the
  // height left above the keyboard, so that what rests at the bottom moves up.
  onKeyboard?: "stay" | "reflow";
};

// The scroll view of the pages that hold fields. It must reach the bottom of the screen. It scrolls the focused field
// above the keyboard and lets everything else be scrolled there. It works from window coordinates, so it needs no
// offset for a header.
export function FormScrollView({ children, contentStyle, style, onKeyboard = "stay" }: FormScrollViewProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAwareScrollView
      mode={onKeyboard === "reflow" ? "layout" : "insets"}
      bottomOffset={SPACE_BELOW_FOCUSED_FIELD}
      // The open keyboard covers the bottom safe area, which the content already leaves free.
      extraKeyboardSpace={-insets.bottom}
      // Without it, the first tap on a button would only close the keyboard.
      keyboardShouldPersistTaps="handled"
      style={style}
      contentContainerStyle={[{ flexGrow: 1 }, contentStyle]}
    >
      {children}
    </KeyboardAwareScrollView>
  );
}
