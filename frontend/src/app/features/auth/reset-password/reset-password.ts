import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { TranslocoPipe } from '@jsverse/transloco';

import { ResetPasswordForm } from './reset-password-form/reset-password-form';

@Component({
  selector: 'app-reset-password',
  imports: [ResetPasswordForm, TranslocoPipe],
  templateUrl: './reset-password.html',
})
export class ResetPassword implements OnInit {
  private readonly router = inject(Router);

  /** Read once: the token then leaves the address. */
  protected readonly token = inject(ActivatedRoute).snapshot.queryParamMap.get('token');

  async ngOnInit(): Promise<void> {
    if (this.token) {
      await this.router.navigate([], { replaceUrl: true, queryParams: {} });
    }
  }
}
