import { Component } from '@angular/core';
import { ErrorPage } from '../error-page/error-page';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  imports: [ErrorPage, TranslocoPipe],
})
export class NotFound {}
