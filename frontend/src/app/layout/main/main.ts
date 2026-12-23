import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

/** The layout of the pages that show the site header. */
@Component({
  selector: 'app-main',
  imports: [RouterOutlet, Header],
  templateUrl: './main.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Main {}
