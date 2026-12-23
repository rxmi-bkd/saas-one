import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** The layout of the pages open to everyone, without the site header. */
@Component({
  selector: 'app-public',
  imports: [RouterOutlet],
  templateUrl: './public.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Public {}
