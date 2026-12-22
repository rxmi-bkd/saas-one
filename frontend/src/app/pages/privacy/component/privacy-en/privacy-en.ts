import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../core/constant/route.constant';
import { LegalDocument } from '../../../../layout/legal-document/legal-document';
import { PRIVACY_UPDATED_ON } from '../../privacy.constant';

@Component({
  selector: 'app-privacy-en',
  imports: [LegalDocument, RouterLink],
  templateUrl: './privacy-en.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyEn {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly PRIVACY_UPDATED_ON = PRIVACY_UPDATED_ON;
}
