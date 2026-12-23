import { HttpErrorResponse } from '@angular/common/http';

import { translate } from '@jsverse/transloco';

/** The translation key to show for each HTTP status a form expects. */
export type StatusErrorKeys = Readonly<Partial<Record<number, string>>>;

/** The text for a failed request. Any failure missing from the table is shown as a server error. */
export function requestErrorMessage(error: unknown, errorKeys: StatusErrorKeys): string {
  const key = error instanceof HttpErrorResponse ? errorKeys[error.status] : undefined;
  return translate(key ?? 'error.serverError');
}

/** The text for an invalid field, whose translated name is part of the sentence. */
export function fieldErrorMessage(errorKey: string, fieldKey: string, length?: number): string {
  return translate(errorKey, { field: translate(fieldKey), length });
}
