import { create } from "zustand";

import { setUnauthorizedHandler } from "@/api/backend";
import { classifyApiError } from "@/api/errors/classify-api-error";
import { queryClient } from "@/api/query-client";
import { currentUserQuery } from "@/features/users/current-user-query";
import { deleteCurrentUser } from "@/features/users/users-api";
import { deleteAccessToken, readAccessToken, saveAccessToken } from "@/utils/token-storage";

import * as authApi from "./auth-api";

type AuthState = {
  /** True until the startup check of the stored Access Token has finished. */
  isAuthenticated: boolean;
  /** Checks the stored Access Token at startup. */
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  /** Creates the account, then signs the User in. Calling it again after a failed Sign In does not sign up twice. */
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Permanently deletes the User's account, then signs them out. */
  deleteAccount: (password: string) => Promise<void>;
};

export const useAuthStore = create<AuthState>()((set, get) => {
  // Loads the User before showing them as signed in, so that no screen appears without their details.
  // Someone is waiting for the answer, so a failure is reported at once instead of being retried.
  async function startSession() {
    await queryClient.query({ ...currentUserQuery, retry: false });
    const session: Partial<AuthState> = { isAuthenticated: true };
    set(session);
  }

  // The sign-in state goes first, so that no signed-in screen is left without its User.
  // Clearing the cache also drops the requests in flight: their answer cannot bring the User back.
  function clearSession() {
    const noSession: Partial<AuthState> = { isAuthenticated: false };
    set(noSession);
    queryClient.clear();
  }

  async function signOut() {
    clearSession();
    await deleteAccessToken();
  }

  async function restore() {
    const storedToken = await readAccessToken();

    if (!storedToken) {
      clearSession();
      return;
    }

    try {
      await startSession();
    } catch (error) {
      if (classifyApiError(error) === "unauthorized") {
        await signOut();
        return;
      }
      // Keep the stored token: the server may simply be unreachable.
      clearSession();
    }
  }

  async function signIn(email: string, password: string) {
    const { accessToken } = await authApi.signIn(email, password);
    await saveAccessToken(accessToken);
    try {
      await startSession();
    } catch (error) {
      await signOut();
      throw error;
    }
  }

  // The email whose account was created, so a retry after a failed Sign In skips the sign up.
  let signedUpEmail: string | null = null;

  async function signUp(email: string, password: string) {
    if (signedUpEmail !== email) {
      await authApi.signUp(email, password);
      signedUpEmail = email;
    }
    await signIn(email, password);
  }

  async function deleteAccount(password: string) {
    try {
      await deleteCurrentUser(password);
    } catch (error) {
      // The User is already gone: an earlier request deleted them, but its response was lost.
      if (classifyApiError(error) !== "notFound") throw error;
    }
    // The email is free again, so signing up with it must create a new account.
    signedUpEmail = null;
    await signOut();
  }

  // An Access Token rejected on any later request ends the Session. While no User is signed in, a 401 is only a failed Sign In.
  setUnauthorizedHandler(() => {
    if (get().isAuthenticated) void signOut();
  });

  const initialState: AuthState = {
    isAuthenticated: false,
    restore,
    signIn,
    signUp,
    signOut,
    deleteAccount,
  };

  return initialState;
});
