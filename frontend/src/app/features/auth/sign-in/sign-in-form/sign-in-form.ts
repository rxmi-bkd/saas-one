import { Component, inject, signal } from '@angular/core';

import { Router } from '@angular/router';

import { email, form, required } from '@angular/forms/signals';

import { AuthStore } from '../../auth-store';
import { ROUTE_URLS } from '../../../../route-paths';
import { fieldErrorMessage, requestErrorMessage, StatusErrorKeys } from '../../form-errors';
import { SignInFormValue } from './sign-in-form.model';
import { FormContainer } from '../../../../components/form-container/form-container';
import { FormField } from '../../../../components/form-field/form-field';
import { TranslocoPipe } from '@jsverse/transloco';

const SIGN_IN_ERROR_KEYS: StatusErrorKeys = {
  400: 'error.invalidSignInRequest',
  401: 'error.invalidCredentials',
  403: 'error.disabledAccount',
  429: 'error.tooManyAttempts',
};

@Component({
  selector: 'app-sign-in-form',
  imports: [FormContainer, FormField, TranslocoPipe],
  templateUrl: './sign-in-form.html',
})
export class SignInForm {
  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  private readonly model = signal<SignInFormValue>({ email: '', password: '' });

  protected readonly signInForm = form(
    this.model,
    (schema) => {
      required(schema.email, {
        message: () => fieldErrorMessage('error.required', 'field.email'),
      });
      email(schema.email, {
        message: () => fieldErrorMessage('error.invalid', 'field.email'),
      });
      required(schema.password, {
        message: () => fieldErrorMessage('error.required', 'field.password'),
      });
    },
    {
      submission: {
        action: async () => {
          const { email, password } = this.model();
          try {
            await this.authStore.signIn(email, password);
            await this.router.navigateByUrl(ROUTE_URLS.admin);
            return undefined;
          } catch (error) {
            return {
              kind: 'sign-in',
              message: requestErrorMessage(error, SIGN_IN_ERROR_KEYS),
            };
          }
        },
      },
    },
  );
}
