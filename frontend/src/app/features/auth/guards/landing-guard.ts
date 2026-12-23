import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../auth-store';
import { ROUTE_URLS } from '../../../route-paths';

/**
 * Sends a signed-in Admin from the Landing Page to the admin page. Other signed-in Users stay on it: the admin page
 * would refuse them, and its way back leads here.
 */
export function landingGuard() {
  const router = inject(Router);
  const authenticationService = inject(AuthStore);
  const adminPage = router.createUrlTree([ROUTE_URLS.admin]);
  return authenticationService.isAdmin() ? adminPage : true;
}
