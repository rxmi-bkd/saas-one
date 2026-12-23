import { Routes } from '@angular/router';
import { Main } from './layout/main/main';
import { Public } from './layout/public/public';
import { SignIn } from './features/auth/sign-in/sign-in';
import { ResetPassword } from './features/auth/reset-password/reset-password';
import { PasswordUpdated } from './features/auth/password-updated/password-updated';
import { EnableAccount } from './features/auth/enable-account/enable-account';
import { Admin } from './features/admin/admin';
import { NotFound } from './layout/not-found/not-found';
import { AccessDenied } from './layout/access-denied/access-denied';
import { guestGuard } from './features/auth/guards/guest-guard';
import { authenticationGuard } from './features/auth/guards/authentication-guard';
import { adminGuard } from './features/auth/guards/admin-guard';
import { landingGuard } from './features/auth/guards/landing-guard';
import { ROUTE_PATHS } from './route-paths';

export const routes: Routes = [
  {
    path: ROUTE_PATHS.home,
    pathMatch: 'full',
    canActivate: [landingGuard],
    loadComponent: () => import('./features/landing/landing').then((module) => module.Landing),
  },
  {
    path: ROUTE_PATHS.terms,
    loadComponent: () => import('./features/legal/terms/terms').then((module) => module.Terms),
  },
  {
    path: ROUTE_PATHS.privacy,
    loadComponent: () => import('./features/legal/privacy/privacy').then((module) => module.Privacy),
  },
  {
    path: '',
    component: Main,
    children: [
      {
        path: ROUTE_PATHS.admin,
        canActivate: [authenticationGuard, adminGuard],
        component: Admin,
      },
    ],
  },
  {
    path: '',
    component: Public,
    children: [
      {
        path: ROUTE_PATHS.home,
        canActivate: [guestGuard],
        children: [
          {
            path: ROUTE_PATHS.signIn,
            component: SignIn,
          },
          {
            path: ROUTE_PATHS.resetPassword,
            component: ResetPassword,
          },
          {
            path: ROUTE_PATHS.passwordUpdated,
            component: PasswordUpdated,
          },
          {
            path: ROUTE_PATHS.enableAccount,
            component: EnableAccount,
          },
        ],
      },
      {
        path: ROUTE_PATHS.accessDenied,
        component: AccessDenied,
      },
      {
        path: '**',
        component: NotFound,
      },
    ],
  },
];
