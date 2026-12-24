import { classifyApiError } from "@/api/errors/classify-api-error";
import { queryClient } from "@/api/query-client";
import { currentUserQuery } from "@/features/users/current-user-query";
import { changePassword } from "@/features/users/users-api";
import { fakeNetwork } from "@/testing/fake-network";
import { fakeSecureStore } from "@/testing/fake-secure-store";

import { useAuthStore } from "./auth-store";

const SIGN_IN = "/api/v1/public/mobile/security/login";
const SIGN_UP = "/api/v1/public/mobile/users";
const CURRENT_USER = "/api/v1/mobile/users/me";
const PASSWORD = "/api/v1/mobile/users/password";

const amina = {
  id: "7f1c",
  email: "amina@example.com",
  role: "USER",
  createdAt: "2026-01-05T10:00:00Z",
  enabled: true,
};

const auth = () => useAuthStore.getState();
const cachedUser = () => queryClient.getQueryData(currentUserQuery.queryKey);

function acceptSignIn(accessToken = "new-token") {
  fakeNetwork.respond("POST", SIGN_IN, {
    status: 200,
    json: { accessToken, tokenType: "Bearer", expiresIn: 3600 },
  });
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });
}

async function startSignedIn() {
  acceptSignIn();
  await auth().signIn(amina.email, "a-password");
}

function countRequests(path: string) {
  return fakeNetwork.receivedRequests().filter((request) => request.path === path).length;
}

function expectSignedIn() {
  expect(auth().isAuthenticated).toBe(true);
  expect(cachedUser()).toEqual(amina);
}

function expectSignedOut() {
  expect(auth().isAuthenticated).toBe(false);
  expect(queryClient.getQueryCache().getAll()).toEqual([]);
}

// Resolves to how the app classifies the failure, which is what the screens show.
async function failureOf(action: Promise<unknown>) {
  try {
    await action;
  } catch (error) {
    return classifyApiError(error);
  }
  throw new Error("The action was expected to fail");
}

// The fake server answers at once, so nothing is left to wait for after one turn of the event loop.
function letRequestsFinish() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

beforeEach(() => {
  useAuthStore.setState(useAuthStore.getInitialState(), true);
});

describe("at startup", () => {
  test("without an Access Token, the User is signed out and nothing is requested", async () => {
    await auth().restore();

    expectSignedOut();
    expect(fakeNetwork.receivedRequests()).toEqual([]);
  });

  test("with a valid Access Token, the User is signed in and their details are loaded", async () => {
    fakeSecureStore.holdAccessToken("stored-token");
    fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });

    await auth().restore();
    await letRequestsFinish();

    expectSignedIn();
    expect(fakeSecureStore.heldAccessToken()).toBe("stored-token");
  });

  test("with a rejected Access Token, the User is signed out and the Access Token is discarded", async () => {
    fakeSecureStore.holdAccessToken("expired-token");
    fakeNetwork.respond("GET", CURRENT_USER, { status: 401 });

    await auth().restore();
    await letRequestsFinish();

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  test("the app does not wait for the server, whose late rejection still signs the User out", async () => {
    fakeSecureStore.holdAccessToken("expired-token");
    fakeNetwork.respond("GET", CURRENT_USER, { status: 401 });
    const releaseAnswers = fakeNetwork.holdAnswers();

    await auth().restore();
    expect(auth().isAuthenticated).toBe(true);

    releaseAnswers();
    await letRequestsFinish();
    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  describe("when the server gives no valid answer, even after the retries", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test("without network, the User stays signed in without their details", async () => {
      fakeSecureStore.holdAccessToken("stored-token");
      fakeNetwork.disconnect();

      await auth().restore();
      await jest.runAllTimersAsync();

      expect(auth().isAuthenticated).toBe(true);
      expect(cachedUser()).toBeUndefined();
      expect(fakeSecureStore.heldAccessToken()).toBe("stored-token");
    });

    test("with a failing server, the User stays signed in", async () => {
      fakeSecureStore.holdAccessToken("stored-token");
      fakeNetwork.respond("GET", CURRENT_USER, { status: 500 });

      await auth().restore();
      await jest.runAllTimersAsync();

      expect(auth().isAuthenticated).toBe(true);
      expect(fakeSecureStore.heldAccessToken()).toBe("stored-token");
    });
  });
});

describe("Sign In", () => {
  test("signs the User in and stores their Access Token", async () => {
    acceptSignIn();

    await auth().signIn(amina.email, "a-password");

    expectSignedIn();
    expect(fakeSecureStore.heldAccessToken()).toBe("new-token");
    const [signIn, currentUser] = fakeNetwork.receivedRequests();
    expect(signIn.body).toEqual({ email: amina.email, password: "a-password" });
    expect(currentUser.headers.authorization).toBe("Bearer new-token");
  });

  test("with wrong credentials, only fails: a 401 does not touch the stored Access Token", async () => {
    fakeSecureStore.holdAccessToken("stored-token");
    fakeNetwork.respond("POST", SIGN_IN, { status: 401 });

    expect(await failureOf(auth().signIn(amina.email, "wrong-password"))).toBe("unauthorized");

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBe("stored-token");
  });

  test("fails and discards the Access Token when the User cannot be loaded", async () => {
    acceptSignIn();
    fakeNetwork.respond("GET", CURRENT_USER, { status: 500 });

    expect(await failureOf(auth().signIn(amina.email, "a-password"))).toBe("other");

    expectSignedOut();
    expect(countRequests(CURRENT_USER)).toBe(1);
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });
});

describe("sign up", () => {
  test("creates the account, then signs the User in", async () => {
    acceptSignIn();
    fakeNetwork.respond("POST", SIGN_UP, { status: 201 });

    await auth().signUp("new@example.com", "a-password");

    expectSignedIn();
    expect(countRequests(SIGN_UP)).toBe(1);
  });

  test("does not create the account again when retried after a failed Sign In", async () => {
    fakeNetwork.respond("POST", SIGN_UP, { status: 201 });
    fakeNetwork.respond("POST", SIGN_IN, { status: 500 });
    expect(await failureOf(auth().signUp("retry@example.com", "a-password"))).toBe("other");
    expectSignedOut();

    acceptSignIn();
    await auth().signUp("retry@example.com", "a-password");

    expectSignedIn();
    expect(countRequests(SIGN_UP)).toBe(1);
  });

  test("does not Sign In when the account cannot be created, and a retry creates it", async () => {
    acceptSignIn();
    fakeNetwork.respond("POST", SIGN_UP, { status: 409 });
    expect(await failureOf(auth().signUp("taken@example.com", "a-password"))).toBe("conflict");
    expectSignedOut();

    fakeNetwork.respond("POST", SIGN_UP, { status: 201 });
    await auth().signUp("taken@example.com", "a-password");

    expectSignedIn();
    expect(countRequests(SIGN_UP)).toBe(2);
  });
});

describe("signed up, then signed out", () => {
  test("signing up with the same email asks the server again", async () => {
    acceptSignIn();
    fakeNetwork.respond("POST", SIGN_UP, { status: 201 });
    await auth().signUp("same@example.com", "a-password");
    await auth().signOut();

    fakeNetwork.respond("POST", SIGN_UP, { status: 409 });
    expect(await failureOf(auth().signUp("same@example.com", "a-password"))).toBe("conflict");

    expectSignedOut();
  });
});

describe("signed in", () => {
  beforeEach(startSignedIn);

  test("signing out never shows the User as signed in without their details", async () => {
    let wasSignedInWithoutUser = false;
    const check = () => {
      if (auth().isAuthenticated && cachedUser() === undefined) wasSignedInWithoutUser = true;
    };
    const unsubscribes = [useAuthStore.subscribe(check), queryClient.getQueryCache().subscribe(check)];

    await auth().signOut();
    await startSignedIn();

    unsubscribes.forEach((unsubscribe) => unsubscribe());
    expect(wasSignedInWithoutUser).toBe(false);
  });

  test("a refresh still running when the User signs out does not bring them back", async () => {
    const refresh = queryClient.query(currentUserQuery).catch(() => undefined);

    await auth().signOut();
    await refresh;

    expectSignedOut();
  });

  test("a refresh rejected by the server signs the User out", async () => {
    fakeNetwork.respond("GET", CURRENT_USER, { status: 401 });

    await failureOf(queryClient.query(currentUserQuery));

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  test("a refresh that fails keeps the User's details", async () => {
    fakeNetwork.disconnect();

    await failureOf(queryClient.query({ ...currentUserQuery, retry: false }));

    expectSignedIn();
  });

  test("signing out forgets the User, their Access Token and their id", async () => {
    expect(fakeSecureStore.heldUserId()).toBe(amina.id);

    await auth().signOut();

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
    expect(fakeSecureStore.heldUserId()).toBeNull();
  });

  test("a rejected Access Token on any request signs the User out", async () => {
    fakeNetwork.respond("PUT", PASSWORD, { status: 401 });

    expect(await failureOf(changePassword("old-password", "new-password"))).toBe("unauthorized");

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  test("a late rejection of an earlier User's Access Token does not sign out the next User", async () => {
    fakeNetwork.respond("PUT", PASSWORD, { status: 401 });
    const releaseRejection = fakeNetwork.holdAnswers();
    const lateRequest = failureOf(changePassword("old-password", "new-password"));
    await letRequestsFinish();
    expect(countRequests(PASSWORD)).toBe(1);
    fakeNetwork.stopHolding();

    await auth().signOut();
    acceptSignIn("next-token");
    await auth().signIn(amina.email, "a-password");
    releaseRejection();

    expect(await lateRequest).toBe("unauthorized");
    expectSignedIn();
    expect(fakeSecureStore.heldAccessToken()).toBe("next-token");
  });

  test("another failure keeps the User signed in", async () => {
    fakeNetwork.respond("PUT", PASSWORD, { status: 400 });

    expect(await failureOf(changePassword("old-password", "new-password"))).toBe("badRequest");

    expectSignedIn();
    expect(fakeSecureStore.heldAccessToken()).toBe("new-token");
  });
});

describe("Account Deletion", () => {
  beforeEach(startSignedIn);

  test("signs the User out", async () => {
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 204 });

    await auth().deleteAccount("a-password");

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  test("signs the User out when they are already gone", async () => {
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 404 });

    await auth().deleteAccount("a-password");

    expectSignedOut();
    expect(fakeSecureStore.heldAccessToken()).toBeNull();
  });

  test("keeps the User signed in when it fails", async () => {
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 400 });

    expect(await failureOf(auth().deleteAccount("wrong-password"))).toBe("badRequest");

    expectSignedIn();
    expect(fakeSecureStore.heldAccessToken()).toBe("new-token");
  });

  test("lets the same email sign up again", async () => {
    fakeNetwork.respond("POST", SIGN_UP, { status: 201 });
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 204 });
    await auth().signUp("again@example.com", "a-password");
    await auth().deleteAccount("a-password");

    await auth().signUp("again@example.com", "a-password");

    expectSignedIn();
    expect(countRequests(SIGN_UP)).toBe(2);
  });
});
