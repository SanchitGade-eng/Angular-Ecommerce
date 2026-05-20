import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { selectIsAdmin, selectIsAuthenticated } from '../../store/auth/auth.selectors';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.store.select(selectIsAuthenticated).pipe(
      take(1),
      map((auth) => {
        if (!auth) {
          return this.router.createUrlTree(['/auth/login']);
        }
        return true;
      })
    );
  }
}

// Legacy pattern: separate check in component — guard only checks auth
@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.store.select(selectIsAdmin).pipe(
      take(1),
      map((isAdmin) => (isAdmin ? true : this.router.createUrlTree(['/products'])))
    );
  }
}
