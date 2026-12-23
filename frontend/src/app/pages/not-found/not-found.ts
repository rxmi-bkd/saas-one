import { Component } from '@angular/core';
import { Error } from '../../layout/error/error';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  imports: [Error, TranslocoPipe],
})
export class NotFound {}
