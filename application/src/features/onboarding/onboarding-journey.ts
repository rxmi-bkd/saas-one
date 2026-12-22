import { type Href, router } from "expo-router";

const STEP_ROUTES = {
  welcome: "/welcome",
  interests: "/interests",
  gender: "/gender",
  ageRange: "/age-range",
  knowledgeLevel: "/knowledge-level",
  dailyGoal: "/daily-goal",
  reminder: "/reminder",
  goalMotivation: "/goal-motivation",
  signUp: "/onboarding-sign-up",
  commitment: "/commitment",
} as const satisfies Record<string, Href>;

export type OnboardingStep = keyof typeof STEP_ROUTES;

// The order the User goes through the Onboarding steps in.
const STEPS_IN_ORDER: OnboardingStep[] = [
  "welcome",
  "interests",
  "gender",
  "ageRange",
  "knowledgeLevel",
  "dailyGoal",
  "reminder",
  "goalMotivation",
  "signUp",
  "commitment",
];

// Goes to the step that follows `current`. The last step has none, so it stays where it is.
export function goToNextStep(current: OnboardingStep) {
  const currentIndex = STEPS_IN_ORDER.indexOf(current);
  const next = STEPS_IN_ORDER[currentIndex + 1];

  if (next === undefined) return;

  router.push(STEP_ROUTES[next]);
}
