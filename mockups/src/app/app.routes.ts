import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'onboarding',
    title: 'Onboarding mockups',
    loadComponent: () =>
      import('./galleries/onboarding/onboarding').then((m) => m.OnboardingGallery),
  },
  {
    path: 'application',
    title: 'Application mockups',
    loadComponent: () =>
      import('./galleries/application/application').then((m) => m.ApplicationGallery),
  },
  {
    path: 'landing',
    title: 'Landing page mockup',
    loadComponent: () => import('./landing/landing').then((m) => m.Landing),
  },
  { path: '**', redirectTo: 'onboarding' },
];
