import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../core/constant/route.constant';
import { LegalDocument } from '../../../../layout/legal-document/legal-document';
import { TERMS_UPDATED_ON } from '../../terms.constant';

@Component({
  selector: 'app-terms-en',
  imports: [LegalDocument, RouterLink],
  templateUrl: './terms-en.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TermsEn {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly TERMS_UPDATED_ON = TERMS_UPDATED_ON;
}
