import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectRequestedLanguage } from '../../layout/legal-document/requested-language';
import { TermsEn } from './component/terms-en/terms-en';
import { TermsFr } from './component/terms-fr/terms-fr';

@Component({
  selector: 'app-terms',
  imports: [TermsEn, TermsFr],
  templateUrl: './terms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Terms {
  protected readonly language = injectRequestedLanguage();
}
