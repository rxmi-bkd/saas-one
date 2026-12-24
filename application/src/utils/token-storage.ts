import * as SecureStore from "expo-secure-store";

const ACCESS_TOKEN_KEY = "accessToken";
const USER_ID_KEY = "userId";

export function readAccessToken(): Promise<string | null> {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export function saveAccessToken(accessToken: string): Promise<void> {
  return SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
}

export function deleteAccessToken(): Promise<void> {
  return SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
}

// The id of the User the Access Token belongs to. It is there to know whose data to erase from the phone once their
// account is gone, when the server cannot tell any more. Null for a User who signed in before the app stored it.
export function readUserId(): Promise<string | null> {
  return SecureStore.getItemAsync(USER_ID_KEY);
}

export function saveUserId(userId: string): Promise<void> {
  return SecureStore.setItemAsync(USER_ID_KEY, userId);
}

export function deleteUserId(): Promise<void> {
  return SecureStore.deleteItemAsync(USER_ID_KEY);
}
