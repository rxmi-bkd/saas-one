import { Component, inject, signal } from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

import { email, form, required } from '@angular/forms/signals';

import { AuthStore } from '../../auth-store';
import { ROUTE_URLS } from '../../../../route-paths';
import { ErrorMessages } from '../../error-messages';
import { SignInForm as SignInFormValue } from './sign-in-form.model';
import { FormContainer } from '../../../../components/form-container/form-container';
import { FormField } from '../../../../components/form-field/form-field';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-sign-in-form',
  imports: [FormContainer, FormField, TranslocoPipe],
  templateUrl: './sign-in-form.html',
})
export class SignInForm {
  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);
  private readonly errorMessages = inject(ErrorMessages);

  private readonly model = signal<SignInFormValue>({ email: '', password: '' });

  protected readonly signInForm = form(
    this.model,
    (schema) => {
      required(schema.email, {
        message: () => this.errorMessages.required('email'),
      });
      email(schema.email, {
        message: () => this.errorMessages.invalid('email'),
      });
      required(schema.password, {
        message: () => this.errorMessages.required('password'),
      });
    },
    {
      submission: {
        action: async () => {
          const { email, password } = this.model();
          try {
            await this.authStore.login(email, password);
            await this.router.navigateByUrl(ROUTE_URLS.admin);
            return undefined;
          } catch (error) {
            return {
              kind: 'sign-in',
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
          return this.errorMessages.invalidSignInRequest();
        case 401:
          return this.errorMessages.invalidCredentials();
        case 403:
          return this.errorMessages.disabledAccount();
        case 429:
          return this.errorMessages.tooManyAttempts();
        default:
          return this.errorMessages.serverError();
      }
    }
    return this.errorMessages.serverError();
  }
}
