import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../route-paths';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-error-page',
  templateUrl: './error-page.html',
  imports: [RouterLink, TranslocoPipe],
})
export class ErrorPage {
  readonly code = input.required<string>();
  readonly heading = input.required<string>();

  protected readonly ROUTE_URLS = ROUTE_URLS;
}
