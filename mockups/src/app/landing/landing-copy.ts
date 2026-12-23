export type LandingLanguage = 'en' | 'fr';

/** Every text of the landing page, in one language. */
export interface LandingCopy {
  readonly languagePicker: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly appStore: { readonly prefix: string; readonly label: string };
  readonly googlePlay: { readonly prefix: string; readonly label: string };
  readonly terms: string;
  readonly privacy: string;
}

const EN: LandingCopy = {
  languagePicker: 'Language',
  headline: 'Learn the history of Islam',
  subheadline: 'Interactive stories to read and answer.',
  appStore: { prefix: 'Download on the', label: 'App Store' },
  googlePlay: { prefix: 'Get it on', label: 'Google Play' },
  terms: 'Terms of Service',
  privacy: 'Privacy Policy',
};

const FR: LandingCopy = {
  languagePicker: 'Langue',
  headline: "Apprends l'histoire de l'islam",
  subheadline: 'Des récits interactifs à lire et à vivre.',
  appStore: { prefix: 'Télécharger dans', label: "l'App Store" },
  googlePlay: { prefix: 'Disponible sur', label: 'Google Play' },
  terms: "Conditions d'utilisation",
  privacy: 'Politique de confidentialité',
};

export const LANDING_COPY: Record<LandingLanguage, LandingCopy> = { en: EN, fr: FR };
