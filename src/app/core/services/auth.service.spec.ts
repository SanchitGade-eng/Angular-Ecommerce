import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { MockApiService } from './mock-api.service';

// Legacy pattern: done() callback instead of fakeAsync
describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService, MockApiService]
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login with valid credentials', (done) => {
    service.login({ email: 'admin@enterprise.com', password: 'Admin@123' }).subscribe({
      next: (res) => {
        expect(res.token).toContain('mock_signature');
        expect(res.user.role).toBe('admin');
        done();
      },
      error: done.fail
    });
  });

  it('should fail login with invalid credentials', (done) => {
    service.login({ email: 'bad@test.com', password: 'wrong' }).subscribe({
      next: () => done.fail('should have failed'),
      error: (err) => {
        expect(err.message).toBeDefined();
        done();
      }
    });
  });

  it('should persist and restore session', () => {
    const user = { id: '1', email: 't@t.com', firstName: 'T', lastName: 'U', role: 'customer' as const, createdAt: '' };
    service.persistSession({ token: 'tok', user, expiresIn: 3600 });
    const session = service.getStoredSession();
    expect(session?.token).toBe('tok');
    service.clearSession();
    expect(service.getStoredSession()).toBeNull();
  });
});
