import { queryClient } from "@/api/query-client";

import { fakeNetwork } from "./fake-network";
import { fakeSecureStore } from "./fake-secure-store";

// Runs before each test file, so the fakes are in place before the app's modules load.

jest.mock("expo-secure-store", () => {
  const { fakeSecureStore } = jest.requireActual<typeof import("./fake-secure-store")>("./fake-secure-store");
  return fakeSecureStore.module;
});

beforeEach(() => {
  fakeNetwork.reset();
  fakeSecureStore.reset();
});

afterEach(() => {
  queryClient.clear();
  fakeNetwork.assertNoUnexpectedRequest();
});
