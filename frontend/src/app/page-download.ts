import { ErrorHandler, inject, Type } from '@angular/core';
import { NavigationError, Router } from '@angular/router';

/** Browsers word a failed download differently, so it is recognized by this class rather than by its message. */
class PageDownloadError extends Error {}

/** Wraps the import of a page, for `loadComponent`. */
export function downloadPage<T>(importPage: () => Promise<Type<T>>): () => Promise<Type<T>> {
  return async () => {
    try {
      return await importPage();
    } catch (cause) {
      throw new PageDownloadError('The page could not be downloaded', { cause });
    }
  };
}

/**
 * Opens a page that could not be downloaded with a full page load. After a deployment, a tab left open asks for files
 * that no longer exist: the full load gets the new version.
 *
 * It does so only from a page already on screen. When the first navigation of a full load fails, loading again would
 * loop.
 */
export function handleNavigationError({ error, url }: NavigationError): void {
  const isPageOnScreen = inject(Router).lastSuccessfulNavigation() !== null;
  if (error instanceof PageDownloadError && isPageOnScreen) {
    window.location.assign(url);
  } else {
    inject(ErrorHandler).handleError(error);
  }
}
