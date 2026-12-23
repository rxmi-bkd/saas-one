import { currentUserQuery } from "@/features/users/current-user-query";
import { fakeNetwork } from "@/testing/fake-network";

import { queryClient } from "./query-client";

const CURRENT_USER = "/api/v1/mobile/users/me";

// Loads the User without waiting between two attempts, and resolves to the number of requests sent.
async function countAttempts() {
  const load = queryClient.query(currentUserQuery).catch(() => undefined);
  await jest.runAllTimersAsync();
  await load;
  return fakeNetwork.receivedRequests().length;
}

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test("a query retries twice when the server fails", async () => {
  fakeNetwork.respond("GET", CURRENT_USER, { status: 500 });

  expect(await countAttempts()).toBe(3);
});

test.each([400, 401, 404, 429])("a query does not retry when the server refuses it: %i", async (status) => {
  fakeNetwork.respond("GET", CURRENT_USER, { status });

  expect(await countAttempts()).toBe(1);
});
