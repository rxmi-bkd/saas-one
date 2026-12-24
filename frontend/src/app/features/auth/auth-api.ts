import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user.model';
import { PUBLIC_API } from '../../api-urls';

const SECURITY_API = `${PUBLIC_API}/security`;

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly http = inject(HttpClient);

  csrf(): Observable<void> {
    const url = `${SECURITY_API}/csrf`;
    return this.http.get<void>(url);
  }

  signIn(email: string, password: string): Observable<User> {
    const url = `${SECURITY_API}/login`;
    const body = { email, password };
    return this.http.post<User>(url, body);
  }

  signOut(): Observable<void> {
    const url = `${SECURITY_API}/logout`;
    return this.http.post<void>(url, null);
  }

  enableUser(token: string): Observable<void> {
    const url = `${SECURITY_API}/enable-user`;
    const body = { jwt: token };
    return this.http.post<void>(url, body);
  }

  resetPassword(token: string, newPassword: string): Observable<void> {
    const url = `${SECURITY_API}/reset-password`;
    const body = { jwt: token, newPassword };
    return this.http.post<void>(url, body);
  }
}
