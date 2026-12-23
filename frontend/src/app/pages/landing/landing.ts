import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ROUTE_URLS } from '../../core/constant/route.constant';
import { LanguageSelector } from '../../layout/header/language-selector/language-selector';
import { Logo } from '../../shared/ui/logo/logo';
import { StoreButtons } from './component/store-buttons/store-buttons';

/**
 * The Landing Page, whose one goal is downloading the Mobile Client: it leaves out Sign In on purpose.
 * The logo stands alone until the platform has a name.
 */
@Component({
  selector: 'app-landing',
  imports: [LanguageSelector, Logo, RouterLink, StoreButtons, TranslocoPipe],
  templateUrl: './landing.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly legalDocuments = ['terms', 'privacy'] as const;
}
