import { Component } from '@angular/core';
import { ErrorPage } from '../error-page/error-page';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-access-denied',
  templateUrl: './access-denied.html',
  imports: [ErrorPage, TranslocoPipe],
})
export class AccessDenied {}
