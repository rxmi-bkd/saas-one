import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Language } from '../language.model';
import { LANGUAGE_LABELS } from '../languages';
import { LanguageStore } from '../language-store';

/** Takes the text colour of its surroundings, so it suits light and dark backgrounds. */
@Component({
  selector: 'app-language-selector',
  imports: [TranslocoPipe],
  templateUrl: './language-selector.html',
})
export class LanguageSelector {
  private readonly languageStore = inject(LanguageStore);

  protected readonly currentLanguage = this.languageStore.getCurrentLanguageAsSignal();

  protected readonly options = this.languageStore.getLanguages().map((language) => ({
    value: language,
    label: LANGUAGE_LABELS[language],
  }));

  protected choose(language: string) {
    // The options are the only possible values.
    this.languageStore.use(language as Language);
  }
}
