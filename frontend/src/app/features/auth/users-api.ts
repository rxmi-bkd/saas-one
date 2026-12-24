import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user.model';
import { API } from '../../api-urls';

const USERS_API = `${API}/users`;

@Injectable({ providedIn: 'root' })
export class UsersApi {
  private readonly http = inject(HttpClient);

  me(): Observable<User> {
    const url = `${USERS_API}/me`;
    return this.http.get<User>(url);
  }
}
