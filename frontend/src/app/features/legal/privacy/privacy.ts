import { Component, computed } from '@angular/core';
import { Language } from '../../internationalization/language.model';
import { LegalDocument } from '../legal-document/legal-document';
import { injectRequestedLanguage } from '../requested-language';
import { PrivacyEn } from './privacy-en/privacy-en';
import { PrivacyFr } from './privacy-fr/privacy-fr';

/** Change it with every new version of the text, in both languages. */
const UPDATED_ON = '2026-12-22';

// Not in the translation files: those follow the language of the Web Client, not the language of the document.
const TITLES: Record<Language, string> = {
  en: 'Privacy Policy',
  fr: 'Politique de confidentialité',
};

@Component({
  selector: 'app-privacy',
  imports: [LegalDocument, PrivacyEn, PrivacyFr],
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly UPDATED_ON = UPDATED_ON;
  protected readonly language = injectRequestedLanguage();
  protected readonly title = computed(() => TITLES[this.language()]);
}
