/**
 * Writes layout, auth, products, cart, checkout, scanner, admin, payment, dynamic-form modules.
 * Run: node scripts/write-feature-modules.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const APP = path.join(ROOT, 'src', 'app');

function write(rel, content) {
  const full = path.join(APP, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  return rel;
}

const created = [];

function w(rel, content) {
  write(rel, content);
  created.push('src/app/' + rel.replace(/\\/g, '/'));
}

// ========== LAYOUT ==========
w('layout/layout.module.ts', `import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { MainLayoutComponent } from './main-layout.component';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { FooterComponent } from './components/footer/footer.component';
import { CartSidebarComponent } from './components/cart-sidebar/cart-sidebar.component';

@NgModule({
  declarations: [
    MainLayoutComponent,
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    CartSidebarComponent
  ],
  imports: [SharedModule, RouterModule],
  exports: [MainLayoutComponent]
})
export class LayoutModule {}
`);

w('layout/main-layout.component.ts', `import { Component } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  sidebarOpen = true;
  cartOpen = false;

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  openCart(): void {
    this.cartOpen = true;
  }

  closeCart(): void {
    this.cartOpen = false;
  }
}
`);

w('layout/main-layout.component.html', `<mat-sidenav-container class="layout-container">
  <mat-sidenav #drawer class="app-sidenav" [mode]="'side'" [opened]="sidebarOpen">
    <app-sidebar></app-sidebar>
  </mat-sidenav>

  <mat-sidenav-content class="main-content">
    <app-header (toggleMenu)="toggleSidebar()" (openCart)="openCart()"></app-header>
    <main class="page-content">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  </mat-sidenav-content>

  <mat-sidenav #cartDrawer class="cart-drawer" position="end" [opened]="cartOpen" (closedStart)="closeCart()">
    <app-cart-sidebar (close)="closeCart()"></app-cart-sidebar>
  </mat-sidenav>
</mat-sidenav-container>
`);

w('layout/main-layout.component.scss', `.layout-container {
  height: 100vh;
}

.app-sidenav {
  width: 260px;
  border-right: 1px solid rgba(0, 0, 0, 0.08);
}

.cart-drawer {
  width: 360px;
}

.main-content {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #fafafa;
}

.page-content {
  flex: 1;
  padding: 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}
`);

w('layout/components/header/header.component.ts', `import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../../models';
import { logout } from '../../../store/auth/auth.actions';
import { selectCartItemCount, selectCurrentUser, selectIsAuthenticated } from '../../../store/auth/auth.selectors';
import { selectCartItemCount as selectCartCount } from '../../../store/cart/cart.selectors';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleMenu = new EventEmitter<void>();
  @Output() openCart = new EventEmitter<void>();

  cartCount$: Observable<number>;
  user$: Observable<User | null>;
  isAuthenticated$: Observable<boolean>;

  constructor(private store: Store, private router: Router) {
    this.cartCount$ = this.store.select(selectCartCount);
    this.user$ = this.store.select(selectCurrentUser);
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
  }

  onLogout(): void {
    this.store.dispatch(logout());
    this.router.navigate(['/auth/login']);
  }
}
`);

// Fix header import - selectCartItemCount should only come from cart.selectors
const headerTs = `import { Component, EventEmitter, Output } from '@angular/core';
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
  styleUrls: ['./header.component.scss']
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
`;
write('layout/components/header/header.component.ts', headerTs);

w('layout/components/header/header.component.html', `<mat-toolbar color="primary" class="app-header">
  <button mat-icon-button (click)="toggleMenu.emit()" aria-label="Toggle menu">
    <mat-icon>menu</mat-icon>
  </button>
  <a routerLink="/products" class="brand">{{ 'Enterprise Commerce' }}</a>
  <span class="spacer"></span>
  <button mat-icon-button routerLink="/products" matTooltip="Products">
    <mat-icon>storefront</mat-icon>
  </button>
  <button mat-icon-button (click)="openCart.emit()" matTooltip="Cart" class="cart-btn">
    <mat-icon matBadge="{{ (cartCount$ | async) || 0 }}" matBadgeColor="accent" [matBadgeHidden]="!(cartCount$ | async)">
      shopping_cart
    </mat-icon>
  </button>
  <ng-container *ngIf="isAuthenticated$ | async; else guest">
    <button mat-button [matMenuTriggerFor]="userMenu">
      <mat-icon>account_circle</mat-icon>
      {{ (user$ | async)?.firstName }}
    </button>
    <mat-menu #userMenu="matMenu">
      <button mat-menu-item routerLink="/admin" *ngIf="(user$ | async)?.role === 'admin' || (user$ | async)?.role === 'manager'">
        <mat-icon>admin_panel_settings</mat-icon> Admin
      </button>
      <button mat-menu-item routerLink="/products/wishlist">
        <mat-icon>favorite</mat-icon> Wishlist
      </button>
      <mat-divider></mat-divider>
      <button mat-menu-item (click)="onLogout()">
        <mat-icon>logout</mat-icon> Logout
      </button>
    </mat-menu>
  </ng-container>
  <ng-template #guest>
    <a mat-button routerLink="/auth/login">Login</a>
    <a mat-raised-button color="accent" routerLink="/auth/register">Register</a>
  </ng-template>
</mat-toolbar>
`);

w('layout/components/header/header.component.scss', `.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.brand {
  color: inherit;
  text-decoration: none;
  font-weight: 600;
  margin-left: 0.5rem;
}

.spacer {
  flex: 1;
}

.cart-btn {
  margin-right: 0.5rem;
}
`);

w('layout/components/sidebar/sidebar.component.ts', `import { Component } from '@angular/core';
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
  styleUrls: ['./sidebar.component.scss']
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
`);

w('layout/components/sidebar/sidebar.component.html', `<div class="sidebar-brand">
  <mat-icon>store</mat-icon>
  <span>Enterprise Shop</span>
</div>
<mat-nav-list>
  <ng-container *ngFor="let item of navItems">
    <a mat-list-item
       *ngIf="!item.adminOnly || (isAdmin$ | async)"
       [routerLink]="item.route"
       routerLinkActive="active">
      <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
      <span matListItemTitle>{{ item.label }}</span>
    </a>
  </ng-container>
</mat-nav-list>
`);

w('layout/components/sidebar/sidebar.component.scss', `.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.25rem 1rem;
  font-weight: 700;
  font-size: 1.1rem;
  color: #3f51b5;
}

a.active {
  background: rgba(63, 81, 181, 0.08);
  color: #3f51b5;
}
`);

w('layout/components/footer/footer.component.ts', `import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  appName = environment.appName;
  version = environment.version;
  year = new Date().getFullYear();
}
`);

w('layout/components/footer/footer.component.html', `<footer class="app-footer">
  <div class="footer-inner">
    <span>&copy; {{ year }} {{ appName }} v{{ version }}</span>
    <nav>
      <a routerLink="/products">Shop</a>
      <a routerLink="/cart">Cart</a>
      <a routerLink="/auth/login">Account</a>
    </nav>
  </div>
</footer>
`);

w('layout/components/footer/footer.component.scss', `.app-footer {
  border-top: 1px solid #e0e0e0;
  padding: 1rem 1.5rem;
  background: #fff;
  margin-top: auto;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-width: 1400px;
  margin: 0 auto;
  font-size: 0.875rem;
  color: #666;

  nav a {
    margin-left: 1rem;
    color: #3f51b5;
    text-decoration: none;
  }
}
`);

w('layout/components/cart-sidebar/cart-sidebar.component.ts', `import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../../models';
import { removeFromCart, updateQuantity } from '../../../store/cart/cart.actions';
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal,
  selectCartDiscount
} from '../../../store/cart/cart.selectors';

@Component({
  selector: 'app-cart-sidebar',
  templateUrl: './cart-sidebar.component.html',
  styleUrls: ['./cart-sidebar.component.scss']
})
export class CartSidebarComponent {
  @Output() close = new EventEmitter<void>();

  items$: Observable<CartItem[]>;
  subtotal$: Observable<number>;
  total$: Observable<number>;
  discount$: Observable<number>;

  constructor(private store: Store, private router: Router) {
    this.items$ = this.store.select(selectCartItems);
    this.subtotal$ = this.store.select(selectCartSubtotal);
    this.total$ = this.store.select(selectCartTotal);
    this.discount$ = this.store.select(selectCartDiscount);
  }

  updateQty(productId: string, qty: number): void {
    this.store.dispatch(updateQuantity({ productId, quantity: qty }));
  }

  remove(productId: string): void {
    this.store.dispatch(removeFromCart({ productId }));
  }

  goToCart(): void {
    this.close.emit();
    this.router.navigate(['/cart']);
  }

  goToCheckout(): void {
    this.close.emit();
    this.router.navigate(['/checkout']);
  }
}
`);

w('layout/components/cart-sidebar/cart-sidebar.component.html', `<div class="cart-sidebar">
  <div class="cart-sidebar-header">
    <h3>Your Cart</h3>
    <button mat-icon-button (click)="close.emit()"><mat-icon>close</mat-icon></button>
  </div>
  <div class="cart-items" *ngIf="(items$ | async)?.length; else empty">
    <div class="cart-item" *ngFor="let item of items$ | async">
      <img [src]="item.product.images[0]" [alt]="item.product.name" />
      <div class="item-info">
        <strong>{{ item.product.name | truncate:28 }}</strong>
        <span>{{ item.unitPrice | ecCurrency }} × {{ item.quantity }}</span>
        <div class="qty-actions">
          <button mat-icon-button (click)="updateQty(item.productId, item.quantity - 1)" [disabled]="item.quantity <= 1">
            <mat-icon>remove</mat-icon>
          </button>
          <span>{{ item.quantity }}</span>
          <button mat-icon-button (click)="updateQty(item.productId, item.quantity + 1)">
            <mat-icon>add</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="remove(item.productId)">
            <mat-icon>delete</mat-icon>
          </button>
        </div>
      </div>
    </div>
  </div>
  <ng-template #empty>
    <p class="empty-msg">Cart is empty</p>
  </ng-template>
  <div class="cart-summary" *ngIf="(items$ | async)?.length">
    <div class="row"><span>Subtotal</span><span>{{ subtotal$ | async | ecCurrency }}</span></div>
    <div class="row" *ngIf="(discount$ | async)"><span>Discount</span><span>{{ discount$ | async }}%</span></div>
    <div class="row total"><span>Total</span><strong>{{ total$ | async | ecCurrency }}</strong></div>
    <button mat-stroked-button class="full" (click)="goToCart()">View Cart</button>
    <button mat-raised-button color="primary" class="full" (click)="goToCheckout()">Checkout</button>
  </div>
</div>
`);

w('layout/components/cart-sidebar/cart-sidebar.component.scss', `.cart-sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem;
}

.cart-sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
}

.cart-item {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;

  img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 4px;
  }
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.875rem;
}

.qty-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.empty-msg {
  text-align: center;
  color: #888;
  padding: 2rem;
}

.cart-summary {
  border-top: 1px solid #eee;
  padding-top: 1rem;

  .row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }

  .total {
    font-size: 1.1rem;
    margin-bottom: 1rem;
  }

  .full {
    width: 100%;
    margin-bottom: 0.5rem;
  }
}
`);

console.log('Layout files written:', created.length);
fs.writeFileSync(path.join(ROOT, 'scripts', '_created-modules.json'), JSON.stringify(created, null, 2));
console.log('Total so far:', created.length);
