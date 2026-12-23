import { useAuthStore } from "@/features/auth/auth-store";
import { changePassword } from "@/features/users/users-api";
import { fakeNetwork } from "@/testing/fake-network";

import { useOnboardingStore } from "./onboarding-store";

const SIGN_IN = "/api/v1/public/mobile/security/login";
const SIGN_UP = "/api/v1/public/mobile/users";
const CURRENT_USER = "/api/v1/mobile/users/me";
const PASSWORD = "/api/v1/mobile/users/password";

const amina = { firstName: "Amina", email: "amina@example.com", password: "a-password" };

const auth = () => useAuthStore.getState();
const onboarding = () => useOnboardingStore.getState();

function completeOnboarding() {
  onboarding().toggleInterest("companions");
  onboarding().setGender("woman");
  onboarding().setDailyGoal(10);
  onboarding().setFirstName(amina.firstName);
  onboarding().setEmail(amina.email);
  onboarding().setPassword(amina.password);
}

function expectForgotten() {
  expect(onboarding()).toMatchObject({
    interests: [],
    gender: null,
    ageRange: null,
    knowledgeLevel: null,
    dailyGoal: null,
    reminder: null,
    firstName: "",
    email: "",
    password: "",
  });
}

beforeEach(() => {
  useAuthStore.setState(useAuthStore.getInitialState(), true);
  useOnboardingStore.setState(useOnboardingStore.getInitialState(), true);
  fakeNetwork.respond("POST", SIGN_UP, { status: 201 });
  fakeNetwork.respond("POST", SIGN_IN, {
    status: 200,
    json: { accessToken: "new-token", tokenType: "Bearer", expiresIn: 3600 },
  });
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: { email: amina.email } });
  completeOnboarding();
});

test("signing out forgets what the User gave during onboarding", async () => {
  await auth().signUp(amina.email, amina.password);

  await auth().signOut();

  expectForgotten();
});

test("Account Deletion forgets what the User gave during onboarding", async () => {
  await auth().signUp(amina.email, amina.password);
  fakeNetwork.respond("DELETE", CURRENT_USER, { status: 204 });

  await auth().deleteAccount(amina.password);

  expectForgotten();
});

test("a rejected Access Token forgets what the User gave during onboarding", async () => {
  await auth().signUp(amina.email, amina.password);
  fakeNetwork.respond("PUT", PASSWORD, { status: 401 });

  await changePassword("old-password", "new-password").catch(() => undefined);

  expectForgotten();
});

test("a sign up whose Sign In failed keeps everything needed to retry", async () => {
  fakeNetwork.respond("GET", CURRENT_USER, { status: 500 });

  await auth()
    .signUp(amina.email, amina.password)
    .catch(() => undefined);

  expect(onboarding()).toMatchObject({ ...amina, interests: ["companions"], gender: "woman", dailyGoal: 10 });
});
