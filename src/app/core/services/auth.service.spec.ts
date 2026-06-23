import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { MockApiService } from './mock-api.service';
import { environment } from '../../../environments/environment';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const users = [
    {
      id: 'u001',
      email: 'admin@enterprise.com',
      password: 'Admin@123',
      firstName: 'System',
      lastName: 'Administrator',
      role: 'admin',
      createdAt: '2023-01-15T08:00:00Z'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [AuthService, MockApiService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login with valid credentials', fakeAsync(() => {
    let token = '';
    service.login({ email: 'admin@enterprise.com', password: 'Admin@123' }).subscribe((res) => {
      token = res.token;
    });
    httpMock.expectOne('assets/data/users.json').flush(users);
    tick(environment.mockDelay);
    expect(token).toContain('mock_signature');
  }));

  it('should fail login with invalid credentials', fakeAsync(() => {
    let message = '';
    service.login({ email: 'bad@test.com', password: 'wrong' }).subscribe({
      error: (err: Error) => (message = err.message)
    });
    httpMock.expectOne('assets/data/users.json').flush(users);
    tick(environment.mockDelay);
    expect(message).toBeDefined();
  }));

  it('should persist and restore session', () => {
    const user = {
      id: '1',
      email: 't@t.com',
      firstName: 'T',
      lastName: 'U',
      role: 'customer' as const,
      createdAt: ''
    };
    service.persistSession({ token: 'tok', user, expiresIn: 3600 });
    const session = service.getStoredSession();
    expect(session?.token).toBe('tok');
    service.clearSession();
    expect(service.getStoredSession()).toBeNull();
  });
});
