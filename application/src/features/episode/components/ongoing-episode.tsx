import { useFocusEffect } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BackHandler, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { EpisodeHeader } from "@/features/episode/components/episode-header";
import { QuitCard } from "@/features/episode/components/quit-card";
import { ResultSheet } from "@/features/episode/components/result-sheet";
import { StepCard } from "@/features/episode/components/step-card";
import type { EpisodeRun } from "@/features/episode/episode-run";
import { spacing } from "@/theme";

type OngoingEpisodeProps = {
  run: EpisodeRun;
  // The Lives held now.
  lives: number;
  // Called once the User has confirmed.
  onQuit: () => void;
};

// An Episode the User is going through: its header, the current Step, which scrolls when it is too tall, and at the
// bottom what lets them go on. An Interaction has no button: it is answered first, then its result has one.
// The cross and Android's back button ask to confirm before quitting. This does not use `usePreventRemove`, which would
// also hold back the route guard when the User is signed out.
export function OngoingEpisode({ run, lives, onQuit }: OngoingEpisodeProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [isQuitCardVisible, setIsQuitCardVisible] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(0);
  const { episode, stepIndex, answer, result, pressOption, continueFrom } = run;
  const step = episode.steps[stepIndex];
  const isChecked = result !== null;

  // What covers the bottom of the Step, which the User must be able to scroll clear of: the result sheet, or the edge
  // of the screen before the answer. The button of the other Steps stands below the Step instead.
  function getCoveredHeight() {
    if (step.kind !== "interaction") return 0;
    // The sheet only tells its height once it is laid out.
    return isChecked ? Math.max(sheetHeight, insets.bottom) : insets.bottom;
  }

  // Once the card is open, the back button goes to its Modal, which closes it.
  useFocusEffect(() => {
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setIsQuitCardVisible(true);
      return true;
    });
    return () => subscription.remove();
  });

  function quit() {
    setIsQuitCardVisible(false);
    onQuit();
  }

  return (
    <View style={{ flex: 1, paddingTop: insets.top + spacing.sm }}>
      <View style={{ paddingHorizontal: spacing.lg }}>
        <EpisodeHeader
          title={episode.title}
          stepNumber={stepIndex + 1}
          stepCount={episode.steps.length}
          lives={lives}
          onQuit={() => setIsQuitCardVisible(true)}
        />
      </View>

      {/* The key gives each Step a new ScrollView, which starts from its top. */}
      <ScrollView
        key={stepIndex}
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, marginTop: spacing.xs }}
        contentContainerStyle={{
          paddingTop: spacing.sm,
          paddingHorizontal: spacing.lg,
          paddingBottom: spacing.xl + getCoveredHeight(),
        }}
      >
        <StepCard step={step} answer={answer} result={result} onOptionPress={pressOption} />
      </ScrollView>

      {step.kind === "interaction" ? (
        isChecked && (
          <ResultSheet
            result={result}
            explanation={step.explanation}
            onHeightChange={setSheetHeight}
            onContinue={() => continueFrom(stepIndex)}
          />
        )
      ) : (
        <View
          style={{
            paddingTop: spacing.xs,
            paddingHorizontal: spacing.lg,
            paddingBottom: insets.bottom + spacing.sm,
          }}
        >
          <Button
            variant="gold"
            label={t(step.kind === "lesson" ? "episode.finish" : "episode.continue")}
            onPress={() => continueFrom(stepIndex)}
          />
        </View>
      )}

      <QuitCard visible={isQuitCardVisible} onContinue={() => setIsQuitCardVisible(false)} onQuit={quit} />
    </View>
  );
}
