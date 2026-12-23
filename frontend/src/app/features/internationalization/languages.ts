import type { Language } from './language.model';

export const LANGUAGES = ['en', 'fr'] as const;

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
};
