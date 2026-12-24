import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ROUTE_URLS } from '../../route-paths';
import { LanguageSelector } from '../internationalization/language-selector/language-selector';
import { Logo } from '../../components/logo/logo';
import { StoreButtons } from './store-buttons/store-buttons';

/**
 * The Landing Page, whose one goal is downloading the Mobile Client: it leaves out Sign In on purpose.
 * The logo stands alone until the platform has a name.
 */
@Component({
  selector: 'app-landing',
  imports: [LanguageSelector, Logo, RouterLink, StoreButtons, TranslocoPipe],
  templateUrl: './landing.html',
})
export class Landing {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly legalDocuments = ['terms', 'privacy'] as const;
}
