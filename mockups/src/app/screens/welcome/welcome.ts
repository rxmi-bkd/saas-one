import { Component } from '@angular/core';
import { Logo } from '../../ui/logo/logo';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';

/**
 * Welcome screen: the first onboarding screen, shown after the splash.
 * The logo on a faint rosette and a title, a gold "Get started" button
 * and a link to Sign in for Users who already have an account.
 */
@Component({
  imports: [GoldButton, Logo, Ornament],
  selector: 'app-welcome',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './welcome.html',
})
export class Welcome {}
