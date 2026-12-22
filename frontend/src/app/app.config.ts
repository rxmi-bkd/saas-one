import { provideHttpClient, withXsrfConfiguration } from '@angular/common/http';

import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import {
  ApplicationConfig,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

import { InMemoryScrollingOptions, provideRouter, withInMemoryScrolling } from '@angular/router';

import { provideTransloco } from '@jsverse/transloco';

import { routes } from './app.routes';
import { AuthenticationService } from './core/service/authentication.service';
import { LANGUAGES } from './core/constant/language.constant';
import { LanguageService } from './core/service/language.service';
import { TranslocoHttpLoader } from './core/service/transloco-loader';

registerLocaleData(localeFr);

// Opens each page at its top: following a link at the end of a long page must not land in the middle of the next one.
const scrollingOptions: InMemoryScrollingOptions = { scrollPositionRestoration: 'enabled' };

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling(scrollingOptions)),
    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'XSRF-TOKEN',
        headerName: 'X-XSRF-TOKEN',
      }),
    ),
    provideTransloco({
      config: {
        availableLangs: [...LANGUAGES],
        defaultLang: 'en',
        fallbackLang: 'en',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    provideAppInitializer(() => inject(LanguageService).initializeLanguage()),
    provideAppInitializer(() => inject(AuthenticationService).fetchCurrentUser()),
  ],
};
