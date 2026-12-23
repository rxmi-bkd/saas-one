// Stands in for the server in tests. This is the only test file that knows how the app sends its requests:
// replacing the HTTP library changes the part below `answer`, not the test cases.

type Method = "GET" | "POST" | "PUT" | "DELETE";

type FakeResponse = {
  status: number;
  /** Sent as JSON. Leave it out for an empty response. */
  json?: unknown;
};

type SentRequest = {
  method: string;
  path: string;
  /** The names are in lower case. */
  headers: Record<string, string>;
  /** Parsed from JSON, or null when nothing was sent. */
  body: unknown;
};

const BASE_URL = "http://backend.test";

// The app reads its configuration when its modules load, which happens after this file is set up.
process.env.EXPO_PUBLIC_API_BASE_URL = BASE_URL;
process.env.EXPO_PUBLIC_WEB_BASE_URL = "http://web.test";

let responses = new Map<string, FakeResponse>();
let sentRequests: SentRequest[] = [];
let unexpectedRequests: string[] = [];
let isReachable = true;

export const fakeNetwork = {
  /** Answers every matching request this way, until told otherwise. */
  respond(method: Method, path: string, response: FakeResponse) {
    responses.set(`${method} ${path}`, response);
  },

  /** Makes every request fail without a response. */
  disconnect() {
    isReachable = false;
  },

  /** The requests the server received, oldest first. */
  receivedRequests(): SentRequest[] {
    return sentRequests;
  },

  reset() {
    responses = new Map();
    sentRequests = [];
    unexpectedRequests = [];
    isReachable = true;
  },

  /** Without this check, the app would take a request the test forgot to answer for a network failure. */
  assertNoUnexpectedRequest() {
    if (unexpectedRequests.length > 0) {
      throw new Error(`No fake response for: ${unexpectedRequests.join(", ")}`);
    }
  },
};

// Returns null when the server cannot be reached.
function answer(method: string, url: string, headers: Record<string, string>, body: string | null) {
  if (!isReachable) return null;

  const path = url.replace(BASE_URL, "");
  sentRequests.push({ method, path, headers, body: body === null ? null : JSON.parse(body) });

  const response = responses.get(`${method} ${path}`);
  if (response === undefined) {
    unexpectedRequests.push(`${method} ${url}`);
    return null;
  }

  return { status: response.status, body: response.json === undefined ? "" : JSON.stringify(response.json) };
}

// The app's HTTP library sends its requests through XMLHttpRequest, as it does on a device.
class FakeXMLHttpRequest {
  status = 0;
  statusText = "";
  responseText = "";
  onloadend: (() => void) | null = null;
  onerror: (() => void) | null = null;

  private method = "";
  private url = "";
  private headers: Record<string, string> = {};

  open(method: string, url: string) {
    this.method = method;
    this.url = url;
  }

  setRequestHeader(name: string, value: string) {
    this.headers[name.toLowerCase()] = value;
  }

  getAllResponseHeaders() {
    return "";
  }

  send(body: string | null) {
    const response = answer(this.method, this.url, this.headers, body);

    setTimeout(() => {
      if (response === null) {
        this.onerror?.();
        return;
      }
      this.status = response.status;
      this.responseText = response.body;
      this.onloadend?.();
    });
  }
}

Object.defineProperty(globalThis, "XMLHttpRequest", { value: FakeXMLHttpRequest, configurable: true });
