import { fakeNetwork } from "@/testing/fake-network";

import { changePassword, deleteCurrentUser } from "./users-api";

test("changes the password", async () => {
  fakeNetwork.respond("PUT", "/api/v1/mobile/users/password", { status: 204 });

  await changePassword("old-password", "new-password");

  const [request] = fakeNetwork.receivedRequests();
  expect(request.body).toEqual({ oldPassword: "old-password", newPassword: "new-password" });
});

test("confirms the Account Deletion with the password", async () => {
  fakeNetwork.respond("DELETE", "/api/v1/mobile/users/me", { status: 204 });

  await deleteCurrentUser("a-password");

  const [request] = fakeNetwork.receivedRequests();
  expect(request.body).toEqual({ password: "a-password" });
});
