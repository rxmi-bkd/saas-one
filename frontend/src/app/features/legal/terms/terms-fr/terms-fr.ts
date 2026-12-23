import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';
import { LegalDocument } from '../../legal-document/legal-document';
import { TERMS_UPDATED_ON } from '../terms-updated-on';

@Component({
  selector: 'app-terms-fr',
  imports: [LegalDocument, RouterLink],
  templateUrl: './terms-fr.html',
})
export class TermsFr {
  protected readonly ROUTE_URLS = ROUTE_URLS;
  protected readonly TERMS_UPDATED_ON = TERMS_UPDATED_ON;
}
