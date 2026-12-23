import { fakeNetwork } from "@/testing/fake-network";

import { sendForgottenPasswordEmail } from "./auth-api";

test("asks for the Password Reset email", async () => {
  fakeNetwork.respond("POST", "/api/v1/public/mobile/security/send-forgotten-password-email", { status: 204 });

  await sendForgottenPasswordEmail("amina@example.com");

  const [request] = fakeNetwork.receivedRequests();
  expect(request.body).toEqual({ email: "amina@example.com" });
});
