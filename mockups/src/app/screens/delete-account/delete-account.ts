import { Component } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TextField } from '../../ui/text-field/text-field';

/** Delete account screen: asks for the User's password to confirm. */
@Component({
  imports: [Ornament, TextField],
  selector: 'app-delete-account',
  host: {
    class: 'relative flex min-h-full flex-col overflow-hidden bg-cream-100',
  },
  templateUrl: './delete-account.html',
})
export class DeleteAccount {}
