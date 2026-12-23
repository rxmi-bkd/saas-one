import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../auth-store';
import { ROUTE_URLS } from '../../../route-paths';

export function adminGuard() {
  const router = inject(Router);
  const authenticationService = inject(AuthStore);
  return authenticationService.isAdmin() ? true : router.createUrlTree([ROUTE_URLS.accessDenied]);
}
