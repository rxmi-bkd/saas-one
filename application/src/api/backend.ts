import { fetch } from "expo/fetch";

import { API_BASE_URL } from "../constants";
import { readAccessToken } from "../utils/token-storage";
import { ApiError } from "./errors/api-error";
import { NetworkError } from "./errors/network-error";

const HTTP_UNAUTHORIZED = 401;

type Method = "GET" | "POST" | "PUT" | "DELETE";

type UnauthorizedHandler = () => void;

let onUnauthorized: UnauthorizedHandler | null = null;

// Registers who to tell when the server rejects a request as unauthorized, so that an expired Access Token ends the Session wherever it is noticed.
export function setUnauthorizedHandler(handler: UnauthorizedHandler) {
  onUnauthorized = handler;
}

async function buildHeaders(body: unknown): Promise<Record<string, string>> {
  const headers: Record<string, string> = { Accept: "application/json" };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const accessToken = await readAccessToken();
  if (accessToken !== null) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return headers;
}

type ServerAnswer = {
  ok: boolean;
  status: number;
  /** Empty when the request failed: only the status of a failure is used. */
  text: string;
};

// Whatever prevents a full answer counts as a network error, including an Access Token that cannot be read.
async function send(method: Method, path: string, body: unknown): Promise<ServerAnswer> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: await buildHeaders(body),
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { ok: response.ok, status: response.status, text: response.ok ? await response.text() : "" };
  } catch {
    throw new NetworkError();
  }
}

// Resolves to the data of the response, or to undefined when the response is empty.
async function request<T>(method: Method, path: string, body?: unknown): Promise<T> {
  const { ok, status, text } = await send(method, path, body);

  if (!ok) {
    if (status === HTTP_UNAUTHORIZED) {
      onUnauthorized?.();
    }
    throw new ApiError(status);
  }

  return (text === "" ? undefined : JSON.parse(text)) as T;
}

export const backend = {
  get: <T>(path: string) => request<T>("GET", path),
  post: <T>(path: string, body: unknown) => request<T>("POST", path, body),
  put: <T>(path: string, body: unknown) => request<T>("PUT", path, body),
  delete: <T>(path: string, body: unknown) => request<T>("DELETE", path, body),
};
