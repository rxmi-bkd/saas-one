import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectRequestedLanguage } from '../../layout/legal-document/requested-language';
import { PrivacyEn } from './component/privacy-en/privacy-en';
import { PrivacyFr } from './component/privacy-fr/privacy-fr';

@Component({
  selector: 'app-privacy',
  imports: [PrivacyEn, PrivacyFr],
  templateUrl: './privacy.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Privacy {
  protected readonly language = injectRequestedLanguage();
}
