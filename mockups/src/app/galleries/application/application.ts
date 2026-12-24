import { Component, signal } from '@angular/core';
import { AppLanguage } from '../../app-language';
import { ChangePassword } from '../../screens/change-password/change-password';
import { DeleteAccount } from '../../screens/delete-account/delete-account';
import { EpisodeComplete } from '../../screens/episode-complete/episode-complete';
import { ForgotPassword } from '../../screens/forgot-password/forgot-password';
import { Home } from '../../screens/home/home';
import { IphoneFrame } from '../../iphone-frame/iphone-frame';
import { Language } from '../../screens/language/language';
import { OutOfLives } from '../../screens/out-of-lives/out-of-lives';
import { Profile } from '../../screens/profile/profile';
import { SignIn } from '../../screens/sign-in/sign-in';
import { Splash } from '../../screens/splash/splash';
import { Step } from '../../screens/step/step';

interface LanguageOption {
  readonly value: AppLanguage;
  readonly label: string;
}

/** Gallery of every app screen, with a picker for the language of the ones that show a Prophet Story. */
@Component({
  imports: [
    ChangePassword,
    DeleteAccount,
    EpisodeComplete,
    ForgotPassword,
    Home,
    IphoneFrame,
    Language,
    OutOfLives,
    Profile,
    SignIn,
    Splash,
    Step,
  ],
  selector: 'app-application-gallery',
  templateUrl: './application.html',
})
export class ApplicationGallery {
  /** Languages listed in the picker, each named in its own language. */
  protected readonly languages: readonly LanguageOption[] = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
  ];
  protected readonly language = signal<AppLanguage>('en');

  protected pickLanguage(value: string): void {
    const picked = this.languages.find((option) => option.value === value);
    if (picked) {
      this.language.set(picked.value);
    }
  }
}
