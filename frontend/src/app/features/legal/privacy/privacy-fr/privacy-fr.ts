import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';
import { LegalDocument } from '../../legal-document/legal-document';
import { PRIVACY_UPDATED_ON } from '../privacy-updated-on';

@Component({
  selector: 'app-privacy-fr',
  imports: [LegalDocument, RouterLink],
  templateUrl: './privacy-fr.html',
})
export class PrivacyFr {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly PRIVACY_UPDATED_ON = PRIVACY_UPDATED_ON;
}
