import * as WebBrowser from "expo-web-browser";

import { useLanguageStore } from "@/features/internationalization/language-store";
import type { Language } from "@/features/internationalization/languages";
import { WEB_BASE_URL } from "@/shared/config";

// Each value is the path of the document on the Web Client.
export type LegalDocument = "terms" | "privacy";

// Taps closer together than this open the document once.
const REPEATED_TAP_MS = 1000;

let lastOpenedAt = 0;

function legalDocumentUrl(legalDocument: LegalDocument, language: Language): string {
  return `${WEB_BASE_URL}/${legalDocument}?lang=${language}`;
}

// Opens the document in the in-app browser, in the language of the app. Never rejects: a failure is only logged.
// Repeated taps are told apart by time and not by waiting for the browser, because on iOS its promise settles only
// when the browser closes, and may not settle at all if the system drops it.
export async function openLegalDocument(legalDocument: LegalDocument): Promise<void> {
  const now = Date.now();
  if (Math.abs(now - lastOpenedAt) < REPEATED_TAP_MS) return;
  lastOpenedAt = now;

  const { language } = useLanguageStore.getState();
  const url = legalDocumentUrl(legalDocument, language);

  try {
    await WebBrowser.openBrowserAsync(url);
  } catch (error) {
    console.error("Failed to open the legal document", error);
  }
}
