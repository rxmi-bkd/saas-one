import { signUp } from "@/features/auth/auth-api";
import { fetchCurrentUser } from "@/features/users/users-api";
import { ApiError } from "@/shared/api/errors/api-error";
import { NetworkError } from "@/shared/api/errors/network-error";
import { fakeNetwork } from "@/testing/fake-network";
import { fakeSecureStore } from "@/testing/fake-secure-store";

const CURRENT_USER = "/api/v1/mobile/users/me";
const SIGN_UP = "/api/v1/public/mobile/users";

async function catchError(request: Promise<unknown>): Promise<unknown> {
  try {
    await request;
  } catch (error) {
    return error;
  }
  throw new Error("The request was expected to fail");
}

test("attaches the stored Access Token", async () => {
  fakeSecureStore.holdAccessToken("stored-token");
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: {} });

  await fetchCurrentUser();

  const [request] = fakeNetwork.receivedRequests();
  expect(request.headers.authorization).toBe("Bearer stored-token");
});

test("sends no Access Token when none is stored", async () => {
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: {} });

  await fetchCurrentUser();

  const [request] = fakeNetwork.receivedRequests();
  expect(request.headers).not.toHaveProperty("authorization");
});

test("sends JSON and asks for JSON", async () => {
  fakeNetwork.respond("POST", SIGN_UP, { status: 201 });

  await signUp("amina@example.com", "a-password");

  const [request] = fakeNetwork.receivedRequests();
  expect(request.headers["content-type"]).toMatch(/^application\/json/);
  expect(request.headers.accept).toBe("application/json");
  expect(request.body).toEqual({ email: "amina@example.com", password: "a-password" });
});

test("accepts an empty response", async () => {
  fakeNetwork.respond("POST", SIGN_UP, { status: 204 });

  await signUp("amina@example.com", "a-password");

  expect(fakeNetwork.receivedRequests()).toHaveLength(1);
});

test.each([400, 401, 404, 409, 429, 500])("keeps the status of an HTTP failure: %i", async (status) => {
  fakeNetwork.respond("GET", CURRENT_USER, { status, json: { detail: "Refused" } });

  const error = await catchError(fetchCurrentUser());

  expect(error).toBeInstanceOf(ApiError);
  expect(error).toHaveProperty("status", status);
});

test("reports a network error when the server is unreachable", async () => {
  fakeNetwork.disconnect();

  const error = await catchError(fetchCurrentUser());

  expect(error).toBeInstanceOf(NetworkError);
});
