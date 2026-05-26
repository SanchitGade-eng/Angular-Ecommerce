import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectIsAdmin } from '../../../store/auth/auth.selectors';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    standalone: false
})
export class SidebarComponent {
  isAdmin$: Observable<boolean>;

  navItems: NavItem[] = [
    { label: 'Products', icon: 'inventory_2', route: '/products' },
    { label: 'Cart', icon: 'shopping_cart', route: '/cart' },
    { label: 'Checkout', icon: 'payment', route: '/checkout' },
    { label: 'Scanner', icon: 'qr_code_scanner', route: '/scanner' },
    { label: 'Admin', icon: 'dashboard', route: '/admin', adminOnly: true }
  ];

  constructor(private store: Store) {
    this.isAdmin$ = this.store.select(selectIsAdmin);
  }
}
