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
import { AuthStore } from './features/auth/auth-store';
import { LANGUAGES } from './features/internationalization/languages';
import { LanguageStore } from './features/internationalization/language-store';
import { TranslationLoader } from './features/internationalization/translation-loader';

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
        defaultLang: 'fr',
        fallbackLang: 'en',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslationLoader,
    }),
    provideAppInitializer(() => inject(LanguageStore).initializeLanguage()),
    provideAppInitializer(() => inject(AuthStore).fetchCurrentUser()),
  ],
};
