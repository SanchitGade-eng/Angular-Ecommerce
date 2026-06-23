import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../../models';
import { removeFromCart, updateQuantity } from '../../../store/cart/cart.actions';
import {
  selectCartDiscount,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal
} from '../../../store/cart/cart.selectors';

@Component({
    selector: 'app-cart-sidebar',
    templateUrl: './cart-sidebar.component.html',
    styleUrls: ['./cart-sidebar.component.scss'],
    standalone: false
})
export class CartSidebarComponent {
  @Output() sidebarClose = new EventEmitter<void>();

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
    this.sidebarClose.emit();
    this.router.navigate(['/cart']);
  }

  goToCheckout(): void {
    this.sidebarClose.emit();
    this.router.navigate(['/checkout']);
  }
}
