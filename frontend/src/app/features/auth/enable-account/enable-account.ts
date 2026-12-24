import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthStore } from '../auth-store';
import { TranslocoPipe } from '@jsverse/transloco';

type EnableAccountState = 'loading' | 'enabled' | 'invalid' | 'error';

@Component({
  selector: 'app-enable-account',
  imports: [TranslocoPipe],
  templateUrl: './enable-account.html',
})
export class EnableAccount implements OnInit {
  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  /** Read once: the token then leaves the address. */
  private readonly token = inject(ActivatedRoute).snapshot.queryParamMap.get('token');

  protected readonly state = signal<EnableAccountState>(this.token ? 'loading' : 'invalid');

  async ngOnInit(): Promise<void> {
    if (this.token) {
      try {
        await this.router.navigate([], { replaceUrl: true, queryParams: {} });
        await this.authStore.enableUser(this.token);
        this.state.set('enabled');
      } catch (error) {
        this.state.set(this.mapErrorToState(error));
      }
    }
  }

  private mapErrorToState(error: unknown): EnableAccountState {
    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 409:
          return 'enabled';
        case 400:
        case 401:
        case 404:
          return 'invalid';
      }
    }
    return 'error';
  }
}
