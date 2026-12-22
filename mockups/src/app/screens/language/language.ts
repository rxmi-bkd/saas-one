import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';

interface LanguageOption {
  readonly code: string;
  /** Name of the language, written in that language. */
  readonly name: string;
}

const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
];

/** Code of the language drawn as picked. */
const PICKED = 'en';

/** Language screen: opened from Profile; lists every language, the picked one marked with a check. */
@Component({
  imports: [Ornament],
  selector: 'app-language',
  host: {
    class: 'relative flex min-h-full flex-col overflow-hidden bg-cream-100',
  },
  templateUrl: './language.html',
})
export class Language {
  protected readonly languages = LANGUAGES;
  protected readonly picked = PICKED;
}
