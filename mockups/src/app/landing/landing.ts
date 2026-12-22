import { Component, computed, signal } from '@angular/core';
import { Logo } from '../ui/logo/logo';
import { LANDING_COPY, LandingLanguage } from './landing-copy';
import { StoreButtons } from './store-buttons/store-buttons';

interface LanguageOption {
  readonly value: LandingLanguage;
  readonly label: string;
}

/**
 * Landing page of the Web Client: a responsive page whose one goal is downloading the app.
 * A single green hero that fills the window, with the footer under it.
 * Written in English and French, with a picker in the header. The logo stands alone until there is a name.
 */
@Component({
  imports: [Logo, StoreButtons],
  selector: 'app-landing',
  host: {
    class: 'flex min-h-dvh flex-col',
    '[attr.lang]': 'language()',
  },
  templateUrl: './landing.html',
})
export class Landing {
  /** Languages listed in the picker, each named in its own language. */
  protected readonly languages: readonly LanguageOption[] = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
  ];
  protected readonly language = signal<LandingLanguage>('en');
  protected readonly copy = computed(() => LANDING_COPY[this.language()]);

  protected pickLanguage(value: string): void {
    const picked = this.languages.find((option) => option.value === value);
    if (picked) {
      this.language.set(picked.value);
    }
  }
}
