import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../features/auth/auth-store';
import { ROUTE_URLS } from '../../route-paths';
import { TranslocoPipe } from '@jsverse/transloco';
import { Logo } from '../../components/logo/logo';
import { LanguageSelector } from '../../features/internationalization/language-selector/language-selector';

/** The site header. It has no background of its own: it goes on a green surface. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslocoPipe, LanguageSelector, Logo],
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  readonly showSignOut = input(false);

  protected readonly ROUTE_URLS = ROUTE_URLS;

  protected async signOut(): Promise<void> {
    try {
      await this.authStore.signOut();
    } finally {
      // The guards only run on navigation: without it, the page meant for signed-in Users stays on screen.
      await this.router.navigateByUrl(ROUTE_URLS.signIn);
    }
  }
}
