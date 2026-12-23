import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

/** The layout of the short pages open to everyone: all green, with a header that has no sign-out button. */
@Component({
  selector: 'app-public',
  imports: [RouterOutlet, Header],
  templateUrl: './public.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Public {}
