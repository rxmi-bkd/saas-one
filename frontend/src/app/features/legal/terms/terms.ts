import { Component, computed } from '@angular/core';
import { Language } from '../../internationalization/language.model';
import { LegalDocument } from '../legal-document/legal-document';
import { injectRequestedLanguage } from '../requested-language';
import { TermsEn } from './terms-en/terms-en';
import { TermsFr } from './terms-fr/terms-fr';

/** Change it with every new version of the text, in both languages. */
const UPDATED_ON = '2026-12-22';

// Not in the translation files: those follow the language of the Web Client, not the language of the document.
const TITLES: Record<Language, string> = {
  en: 'Terms of Service',
  fr: "Conditions d'utilisation",
};

@Component({
  selector: 'app-terms',
  imports: [LegalDocument, TermsEn, TermsFr],
  templateUrl: './terms.html',
})
export class Terms {
  protected readonly UPDATED_ON = UPDATED_ON;
  protected readonly language = injectRequestedLanguage();
  protected readonly title = computed(() => TITLES[this.language()]);
}
