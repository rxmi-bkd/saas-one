import { create } from "zustand";

import type { User } from "@/features/users/models/user";
import { deleteCurrentUser, fetchCurrentUser } from "@/features/users/users-api";
import { setUnauthorizedHandler } from "@/shared/api/backend";
import { classifyApiError } from "@/shared/api/errors/classify-api-error";
import { deleteAccessToken, readAccessToken, saveAccessToken } from "@/shared/storage/token-storage";

import * as authApi from "./auth-api";

type AuthState = {
  /** True until the startup check of the stored Access Token has finished. */
  isAuthenticated: boolean;
  user: User | null;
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
  function setSession(user: User) {
    const session: Partial<AuthState> = { user, isAuthenticated: true };
    set(session);
  }

  function clearSession() {
    const noSession: Partial<AuthState> = { user: null, isAuthenticated: false };
    set(noSession);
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
      const response = await fetchCurrentUser();
      setSession(response.data);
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
    const signInResponse = await authApi.signIn(email, password);
    await saveAccessToken(signInResponse.data.accessToken);
    try {
      const userResponse = await fetchCurrentUser();
      setSession(userResponse.data);
    } catch (error) {
      await deleteAccessToken();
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
    user: null,
    restore,
    signIn,
    signUp,
    signOut,
    deleteAccount,
  };

  return initialState;
});
