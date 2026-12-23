import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';

@Component({
  selector: 'app-privacy-fr',
  imports: [RouterLink],
  templateUrl: './privacy-fr.html',
})
export class PrivacyFr {
  protected readonly ROUTE_URLS = ROUTE_URLS;
}
