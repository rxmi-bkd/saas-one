import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../model/user.model';
import { API } from '../constant/api.constant';

const USERS_API = `${API}/users`;

@Injectable({ providedIn: 'root' })
export class UserHttp {
  private readonly http = inject(HttpClient);

  me(): Observable<User> {
    const url = `${USERS_API}/me`;
    return this.http.get<User>(url);
  }
}
