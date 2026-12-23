import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';

@Component({
  selector: 'app-privacy-en',
  imports: [RouterLink],
  templateUrl: './privacy-en.html',
})
export class PrivacyEn {
  protected readonly ROUTE_URLS = ROUTE_URLS;
}
