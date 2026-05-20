import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  const mockStore = {
    select: jasmine.createSpy('select').and.returnValue(of(false))
  };
  const mockRouter = {
    createUrlTree: jasmine.createSpy('createUrlTree').and.returnValue({})
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: Store, useValue: mockStore },
        { provide: Router, useValue: mockRouter }
      ]
    });
    guard = TestBed.inject(AuthGuard);
  });

  it('should redirect when not authenticated', (done) => {
    guard.canActivate({} as any, { url: '/checkout' } as any).subscribe((result) => {
      expect(mockRouter.createUrlTree).toHaveBeenCalled();
      done();
    });
  });
});
