import { Component, inject, input, signal } from '@angular/core';

import { Router } from '@angular/router';

import { form, maxLength, minLength, required } from '@angular/forms/signals';

import { AuthStore } from '../../auth-store';
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '../../password-rules';
import { ROUTE_URLS } from '../../../../route-paths';
import { fieldErrorMessage, requestErrorMessage, StatusErrorKeys } from '../../form-errors';
import { ResetPasswordFormValue } from './reset-password-form.model';
import { FormContainer } from '../../../../components/form-container/form-container';
import { FormField } from '../../../../components/form-field/form-field';
import { TranslocoPipe } from '@jsverse/transloco';

const RESET_PASSWORD_ERROR_KEYS: StatusErrorKeys = {
  400: 'error.invalidResetPasswordRequest',
  401: 'error.invalidResetToken',
  429: 'error.tooManyAttempts',
};

@Component({
  selector: 'app-reset-password-form',
  imports: [FormContainer, FormField, TranslocoPipe],
  templateUrl: './reset-password-form.html',
})
export class ResetPasswordForm {
  readonly token = input.required<string>();

  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  private readonly model = signal<ResetPasswordFormValue>({ newPassword: '' });

  protected readonly resetPasswordForm = form(
    this.model,
    (schema) => {
      required(schema.newPassword, {
        message: () => fieldErrorMessage('error.required', 'field.password'),
      });
      minLength(schema.newPassword, PASSWORD_MIN_LENGTH, {
        message: () => fieldErrorMessage('error.minLength', 'field.password', PASSWORD_MIN_LENGTH),
      });
      maxLength(schema.newPassword, PASSWORD_MAX_LENGTH, {
        message: () => fieldErrorMessage('error.maxLength', 'field.password', PASSWORD_MAX_LENGTH),
      });
    },
    {
      submission: {
        action: async () => {
          try {
            await this.authStore.resetPassword(this.token(), this.model().newPassword);
            await this.router.navigateByUrl(ROUTE_URLS.passwordUpdated);
            return undefined;
          } catch (error) {
            return {
              kind: 'reset-password',
              message: requestErrorMessage(error, RESET_PASSWORD_ERROR_KEYS),
            };
          }
        },
      },
    },
  );
}
