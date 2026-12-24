import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { User } from './user.model';
import { UsersApi } from './users-api';
import { AuthApi } from './auth-api';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly usersApi = inject(UsersApi);
  private readonly authApi = inject(AuthApi);

  private readonly _user = signal<User | null>(null);

  readonly isAuthenticated = computed(() => this._user() != null);
  readonly isAdmin = computed(() => this._user()?.role === 'ROLE_ADMIN');

  async fetchCurrentUser(): Promise<void> {
    try {
      const user = await firstValueFrom(this.usersApi.me());
      this._user.set(user);
    } catch {
      this._user.set(null);
    }
  }

  async signIn(email: string, password: string): Promise<void> {
    const user = await firstValueFrom(this.authApi.signIn(email, password));
    await firstValueFrom(this.authApi.csrf());
    this._user.set(user);
  }

  async enableUser(token: string): Promise<void> {
    await firstValueFrom(this.authApi.enableUser(token));
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await firstValueFrom(this.authApi.resetPassword(token, newPassword));
  }

  async signOut(): Promise<void> {
    try {
      await firstValueFrom(this.authApi.signOut());
      await firstValueFrom(this.authApi.csrf());
    } finally {
      this._user.set(null);
    }
  }
}
