import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

/** The layout of the pages for signed-in Users: a green header with the sign-out button, above a cream page. */
@Component({
  selector: 'app-main',
  imports: [RouterOutlet, Header],
  templateUrl: './main.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Main {}
