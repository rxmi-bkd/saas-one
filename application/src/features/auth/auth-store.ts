import { create } from "zustand";

import { setUnauthorizedHandler } from "@/api/backend";
import { classifyApiError } from "@/api/errors/classify-api-error";
import { queryClient } from "@/api/query-client";
import { forgetProgress } from "@/features/progress/progress-actions";
import { currentUserQuery } from "@/features/users/current-user-query";
import { deleteCurrentUser } from "@/features/users/users-api";
import {
  deleteAccessToken,
  deleteUserId,
  readAccessToken,
  readUserId,
  saveAccessToken,
  saveUserId,
} from "@/utils/token-storage";

import * as authApi from "./auth-api";

type AuthState = {
  /** Whether a User is signed in. False until `restore` has found a stored Access Token. */
  isAuthenticated: boolean;
  /** Signs the User back in at startup when an Access Token is stored, without waiting for the server to confirm it. */
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  /** Creates the account, then signs the User in. Calling it again after a failed Sign In does not sign up twice. */
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Permanently deletes the User's account, then signs them out and erases their progress from the phone. */
  deleteAccount: (password: string) => Promise<void>;
};

export const useAuthStore = create<AuthState>()((set, get) => {
  // Loads the User before showing them as signed in, so that no screen appears without their details.
  // Someone is waiting for the answer, so a failure is reported at once instead of being retried.
  async function completeSignIn() {
    const user = await queryClient.query({ ...currentUserQuery, retry: false });
    await saveUserId(user.id);
    const signedIn: Partial<AuthState> = { isAuthenticated: true };
    set(signedIn);
  }

  // The sign-in state goes first, so that no signed-in screen is left without its User.
  // Clearing the cache also drops the requests in flight: their answer cannot bring the User back.
  function forgetUser() {
    const signedOut: Partial<AuthState> = { isAuthenticated: false };
    set(signedOut);
    queryClient.clear();
  }

  async function signOut() {
    forgetUser();
    await Promise.all([deleteAccessToken(), deleteUserId()]);
  }

  async function restore() {
    const storedToken = await readAccessToken();

    if (!storedToken) {
      forgetUser();
      return;
    }

    // Only a 401 proves the Access Token wrong, and the unauthorized handler deals with it whenever it arrives.
    // It is asked for here, so that it does not depend on which screen opens first. Any other failure is for the
    // screens that show the User to report.
    const signedIn: Partial<AuthState> = { isAuthenticated: true };
    set(signedIn);
    queryClient.query(currentUserQuery).catch(() => undefined);
  }

  // The email whose account was created but never signed in, so a retry after a failed Sign In skips the sign up.
  let signedUpEmail: string | null = null;

  async function signIn(email: string, password: string) {
    const { accessToken } = await authApi.signIn(email, password);
    await saveAccessToken(accessToken);
    try {
      await completeSignIn();
    } catch (error) {
      await signOut();
      throw error;
    }
    signedUpEmail = null;
  }

  async function signUp(email: string, password: string) {
    if (signedUpEmail !== email) {
      await authApi.signUp(email, password);
      signedUpEmail = email;
    }
    await signIn(email, password);
  }

  async function deleteAccount(password: string) {
    // Known even when an earlier request deleted the account and the app restarted since.
    let userId = await readUserId();
    try {
      // The User is only loaded if they are not yet.
      const user = await queryClient.query({ ...currentUserQuery, staleTime: Infinity, retry: false });
      if (userId !== user.id) {
        userId = user.id;
        await saveUserId(userId);
      }
      await deleteCurrentUser(password);
    } catch (error) {
      // The User is already gone: an earlier request deleted them, but its response was lost.
      if (classifyApiError(error) !== "notFound") throw error;
    }
    // Signing out comes first, so that no change can be stored after the progress is erased.
    await Promise.all([signOut(), userId === null ? undefined : forgetProgress(userId)]);
  }

  // An Access Token rejected on any later request signs the User out. While no User is signed in, a 401 is only a failed Sign In.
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
