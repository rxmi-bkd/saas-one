import axios, { type InternalAxiosRequestConfig } from "axios";

import { API_BASE_URL } from "../constants";
import { readAccessToken } from "../utils/token-storage";
import { ApiError } from "./errors/api-error";
import { NetworkError } from "./errors/network-error";

export const backend = axios.create({
  baseURL: API_BASE_URL,
  headers: { Accept: "application/json" },
});

async function attachAccessToken(config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
  const accessToken = await readAccessToken();

  if (accessToken !== null) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return config;
}

const HTTP_UNAUTHORIZED = 401;

type UnauthorizedHandler = () => void;

let onUnauthorized: UnauthorizedHandler | null = null;

// Registers who to tell when the server rejects a request as unauthorized, so that an expired Access Token ends the Session wherever it is noticed.
export function setUnauthorizedHandler(handler: UnauthorizedHandler) {
  onUnauthorized = handler;
}

function mapError(error: unknown): never {
  if (!axios.isAxiosError(error) || error.response === undefined) {
    throw new NetworkError();
  }

  if (error.response.status === HTTP_UNAUTHORIZED) {
    onUnauthorized?.();
  }

  throw new ApiError(error.response.status);
}

backend.interceptors.request.use(attachAccessToken);
backend.interceptors.response.use((response) => response, mapError);
