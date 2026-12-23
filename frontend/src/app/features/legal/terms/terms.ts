import { Component } from '@angular/core';
import { injectRequestedLanguage } from '../requested-language';
import { TermsEn } from './terms-en/terms-en';
import { TermsFr } from './terms-fr/terms-fr';

@Component({
  selector: 'app-terms',
  imports: [TermsEn, TermsFr],
  templateUrl: './terms.html',
})
export class Terms {
  protected readonly language = injectRequestedLanguage();
}
