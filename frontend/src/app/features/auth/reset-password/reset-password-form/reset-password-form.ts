import { Component, inject, input, signal } from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

import { form, maxLength, minLength, required } from '@angular/forms/signals';

import { AuthStore } from '../../auth-store';
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '../../password-rules';
import { ROUTE_URLS } from '../../../../route-paths';
import { ErrorMessages } from '../../error-messages';
import { ResetPasswordForm as ResetPasswordFormValue } from './reset-password-form.model';
import { FormContainer } from '../../../../components/form-container/form-container';
import { FormField } from '../../../../components/form-field/form-field';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-reset-password-form',
  imports: [FormContainer, FormField, TranslocoPipe],
  templateUrl: './reset-password-form.html',
})
export class ResetPasswordForm {
  readonly token = input.required<string>();

  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);
  private readonly errorMessages = inject(ErrorMessages);

  private readonly model = signal<ResetPasswordFormValue>({ newPassword: '' });

  protected readonly resetPasswordForm = form(
    this.model,
    (schema) => {
      required(schema.newPassword, {
        message: () => this.errorMessages.required('password'),
      });
      minLength(schema.newPassword, PASSWORD_MIN_LENGTH, {
        message: () => this.errorMessages.minLength('password', PASSWORD_MIN_LENGTH),
      });
      maxLength(schema.newPassword, PASSWORD_MAX_LENGTH, {
        message: () => this.errorMessages.maxLength('password', PASSWORD_MAX_LENGTH),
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
              message: this.mapErrorToMessage(error),
            };
          }
        },
      },
    },
  );

  private mapErrorToMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 400:
          return this.errorMessages.invalidResetPasswordRequest();
        case 401:
          return this.errorMessages.invalidResetToken();
        case 429:
          return this.errorMessages.tooManyAttempts();
        default:
          return this.errorMessages.serverError();
      }
    }
    return this.errorMessages.serverError();
  }
}
