import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Language } from '../../core/model/language.model';

// Not in the translation files: those follow the language of the Web Client, not the language of the document.
const UPDATED_LABELS: Record<Language, string> = {
  en: 'Last updated:',
  fr: 'Dernière mise à jour :',
};

@Component({
  selector: 'app-legal-document',
  imports: [DatePipe],
  templateUrl: './legal-document.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalDocument {
  readonly language = input.required<Language>();
  readonly heading = input.required<string>();
  /** The day of the last change, as `yyyy-MM-dd`. */
  readonly updatedOn = input.required<string>();

  protected readonly updatedLabel = computed(() => UPDATED_LABELS[this.language()]);
}
