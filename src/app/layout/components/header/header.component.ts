import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../../models';
import { logout } from '../../../store/auth/auth.actions';
import { selectCurrentUser, selectIsAuthenticated } from '../../../store/auth/auth.selectors';
import { selectCartItemCount } from '../../../store/cart/cart.selectors';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    standalone: false
})
export class HeaderComponent {
  @Output() toggleMenu = new EventEmitter<void>();
  @Output() openCart = new EventEmitter<void>();

  cartCount$: Observable<number>;
  user$: Observable<User | null>;
  isAuthenticated$: Observable<boolean>;

  constructor(private store: Store, private router: Router) {
    this.cartCount$ = this.store.select(selectCartItemCount);
    this.user$ = this.store.select(selectCurrentUser);
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
  }

  onLogout(): void {
    this.store.dispatch(logout());
    this.router.navigate(['/auth/login']);
  }
}
