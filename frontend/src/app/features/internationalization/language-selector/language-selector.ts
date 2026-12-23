import { Component, effect, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { LANGUAGE_LABELS } from '../languages';
import { LanguageForm } from './language-form.model';
import { LanguageStore } from '../language-store';

/** Takes the text colour of its surroundings, so it suits light and dark backgrounds. */
@Component({
  selector: 'app-language-selector',
  imports: [FormField, TranslocoPipe],
  templateUrl: './language-selector.html',
})
export class LanguageSelector {
  private readonly languageStore = inject(LanguageStore);

  private readonly model = signal<LanguageForm>({ language: this.languageStore.getCurrentLanguage() });

  protected readonly options = this.languageStore.getLanguages().map((language) => ({
    value: language,
    label: LANGUAGE_LABELS[language],
  }));

  protected readonly languageForm = form(this.model);

  constructor() {
    effect(() => {
      const { language } = this.model();
      if (language !== this.languageStore.getCurrentLanguage()) this.languageStore.use(language);
    });
  }
}
