import { HttpErrorResponse } from '@angular/common/http';

import { translate } from '@jsverse/transloco';

/** The translation key to show for each HTTP status a form expects. */
export type StatusErrorKeys = Readonly<Partial<Record<number, string>>>;

/** The failures every form shows the same way. HttpClient gives status 0 to a request that never reached the server. */
const COMMON_ERROR_KEYS: StatusErrorKeys = {
  0: 'error.networkError',
};

/** The text for a failed request. Any failure missing from the tables is shown as a server error. */
export function requestErrorMessage(error: unknown, errorKeys: StatusErrorKeys): string {
  const keys = { ...COMMON_ERROR_KEYS, ...errorKeys };
  const key = error instanceof HttpErrorResponse ? keys[error.status] : undefined;
  return translate(key ?? 'error.serverError');
}

/** The text for an invalid field, whose translated name is part of the sentence. */
export function fieldErrorMessage(errorKey: string, fieldKey: string, length?: number): string {
  return translate(errorKey, { field: translate(fieldKey), length });
}
