import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Gold tasbih (prayer beads) in a soft ring, for a dark background. */
@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Logo {}
