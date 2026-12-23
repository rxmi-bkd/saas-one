import { inject } from '@angular/core';
import { AuthStore } from '../auth-store';
import { Router } from '@angular/router';
import { ROUTE_URLS } from '../../../route-paths';

export function guestGuard() {
  const router = inject(Router);
  const authenticationService = inject(AuthStore);
  return !authenticationService.isAuthenticated() ? true : router.createUrlTree([ROUTE_URLS.home]);
}
