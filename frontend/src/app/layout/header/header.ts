import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../../core/service/authentication.service';
import { ROUTE_URLS } from '../../core/constant/route.constant';
import { TranslocoPipe } from '@jsverse/transloco';
import { Logo } from '../../shared/ui/logo/logo';
import { LanguageSelector } from './language-selector/language-selector';

/** The site header. It has no background of its own: it goes on a green surface. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslocoPipe, LanguageSelector, Logo],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly router = inject(Router);
  private readonly authenticationService = inject(AuthenticationService);

  readonly showSignOut = input(false);

  protected readonly ROUTE_URLS = ROUTE_URLS;

  protected async logout(): Promise<void> {
    try {
      await this.authenticationService.logout();
    } finally {
      // The guards only run on navigation: without it, the page meant for signed-in Users stays on screen.
      await this.router.navigateByUrl(ROUTE_URLS.signIn);
    }
  }
}
