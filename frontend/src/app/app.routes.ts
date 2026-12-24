import { Routes } from '@angular/router';
import { guestGuard } from './features/auth/guards/guest-guard';
import { authenticationGuard } from './features/auth/guards/authentication-guard';
import { adminGuard } from './features/auth/guards/admin-guard';
import { landingGuard } from './features/auth/guards/landing-guard';
import { downloadPage } from './page-download';
import { ROUTE_PATHS } from './route-paths';

export const routes: Routes = [
  {
    path: ROUTE_PATHS.home,
    pathMatch: 'full',
    canActivate: [landingGuard],
    loadComponent: downloadPage(() => import('./features/landing/landing').then((module) => module.Landing)),
  },
  {
    path: ROUTE_PATHS.terms,
    loadComponent: downloadPage(() => import('./features/legal/terms/terms').then((module) => module.Terms)),
  },
  {
    path: ROUTE_PATHS.privacy,
    loadComponent: downloadPage(() => import('./features/legal/privacy/privacy').then((module) => module.Privacy)),
  },
  {
    path: '',
    loadComponent: downloadPage(() => import('./layout/main/main').then((module) => module.Main)),
    children: [
      {
        path: ROUTE_PATHS.admin,
        canActivate: [authenticationGuard, adminGuard],
        loadComponent: downloadPage(() => import('./features/admin/admin').then((module) => module.Admin)),
      },
    ],
  },
  {
    path: '',
    loadComponent: downloadPage(() => import('./layout/public/public').then((module) => module.Public)),
    children: [
      {
        path: ROUTE_PATHS.home,
        canActivate: [guestGuard],
        children: [
          {
            path: ROUTE_PATHS.signIn,
            loadComponent: downloadPage(() =>
              import('./features/auth/sign-in/sign-in').then((module) => module.SignIn),
            ),
          },
          {
            path: ROUTE_PATHS.resetPassword,
            loadComponent: downloadPage(() =>
              import('./features/auth/reset-password/reset-password').then((module) => module.ResetPassword),
            ),
          },
          {
            path: ROUTE_PATHS.passwordUpdated,
            loadComponent: downloadPage(() =>
              import('./features/auth/password-updated/password-updated').then((module) => module.PasswordUpdated),
            ),
          },
          {
            path: ROUTE_PATHS.enableAccount,
            loadComponent: downloadPage(() =>
              import('./features/auth/enable-account/enable-account').then((module) => module.EnableAccount),
            ),
          },
        ],
      },
      {
        path: ROUTE_PATHS.accessDenied,
        loadComponent: downloadPage(() =>
          import('./layout/access-denied/access-denied').then((module) => module.AccessDenied),
        ),
      },
      {
        path: '**',
        loadComponent: downloadPage(() => import('./layout/not-found/not-found').then((module) => module.NotFound)),
      },
    ],
  },
];
