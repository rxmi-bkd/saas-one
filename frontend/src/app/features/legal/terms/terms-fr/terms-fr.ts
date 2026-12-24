import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_URLS } from '../../../../route-paths';

@Component({
  selector: 'app-terms-fr',
  imports: [RouterLink],
  templateUrl: './terms-fr.html',
})
export class TermsFr {
  protected readonly ROUTE_URLS = ROUTE_URLS;
}
