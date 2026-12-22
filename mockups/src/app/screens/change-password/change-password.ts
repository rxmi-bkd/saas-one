import { Component, input } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/**
 * Change password screen: asks for the User's current password, then a new one and its confirmation.
 * Once Update password is pressed, it can be drawn as updated: a check badge, a title
 * and a button back to Profile.
 */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-change-password',
  host: {
    class: 'relative flex min-h-full flex-col overflow-hidden bg-cream-100',
  },
  templateUrl: './change-password.html',
})
export class ChangePassword {
  /** Whether the password has been updated, drawing the success screen. */
  readonly updated = input(false);
}
