import { Component, computed, input } from '@angular/core';

type Tab = 'home' | 'profile';
type Language = 'en' | 'fr';

const LABELS: Record<Language, Record<Tab, string>> = {
  en: { home: 'Home', profile: 'Profile' },
  fr: { home: 'Accueil', profile: 'Profil' },
};

/** Bottom tab bar with Home and Profile tabs. Place it at the bottom of the screen. */
@Component({
  selector: 'app-tab-bar',
  host: {
    class: 'block border-t border-cream-200 bg-cream-50/95 pb-[34px] backdrop-blur',
  },
  templateUrl: './tab-bar.html',
})
export class TabBar {
  /** Tab drawn as selected. */
  readonly active = input<Tab>('home');
  /** Language of the labels. */
  readonly language = input<Language>('en');

  protected readonly labels = computed(() => LABELS[this.language()]);
}
