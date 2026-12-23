import { Component } from '@angular/core';
import { injectRequestedLanguage } from '../requested-language';
import { PrivacyEn } from './privacy-en/privacy-en';
import { PrivacyFr } from './privacy-fr/privacy-fr';

@Component({
  selector: 'app-privacy',
  imports: [PrivacyEn, PrivacyFr],
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly language = injectRequestedLanguage();
}
