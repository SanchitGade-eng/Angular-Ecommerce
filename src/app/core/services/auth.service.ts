import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginCredentials, RegisterPayload, User } from '../../models';
import { MockApiService } from './mock-api.service';

interface StoredUser extends User {
  password?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private mockApi: MockApiService) {}

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.mockApi.getJson<StoredUser[]>('users.json').pipe(
      map((users) => {
        const found = users.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );
        if (!found) {
          throw new Error('Invalid email or password');
        }
        const { password, ...user } = found;
        return {
          token: this.generateMockJwt(user),
          user: user as User,
          expiresIn: 3600
        };
      })
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    const user: User = {
      id: 'u' + Date.now(),
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      role: 'customer',
      createdAt: new Date().toISOString()
    };
    return this.mockApi.simulate({
      token: this.generateMockJwt(user),
      user,
      expiresIn: 3600
    });
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    return this.mockApi.simulate({
      message: `Password reset link sent to ${email} (mock)`
    });
  }

  persistSession(response: AuthResponse): void {
    localStorage.setItem(environment.tokenStorageKey, response.token);
    localStorage.setItem(environment.sessionUserKey, JSON.stringify(response.user));
  }

  clearSession(): void {
    localStorage.removeItem(environment.tokenStorageKey);
    localStorage.removeItem(environment.sessionUserKey);
  }

  getStoredSession(): { user: User; token: string } | null {
    const token = localStorage.getItem(environment.tokenStorageKey);
    const userJson = localStorage.getItem(environment.sessionUserKey);
    if (token && userJson) {
      return { token, user: JSON.parse(userJson) };
    }
    return null;
  }

  private generateMockJwt(user: User): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({ sub: user.id, email: user.email, role: user.role, exp: Date.now() + 86400000 }));
    return `${header}.${payload}.mock_signature`;
  }
}
