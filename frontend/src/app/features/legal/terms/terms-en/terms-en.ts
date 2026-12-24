import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';

@Component({
  selector: 'app-terms-en',
  imports: [RouterLink],
  templateUrl: './terms-en.html',
})
export class TermsEn {
  protected readonly ROUTE_URLS = ROUTE_URLS;
}
