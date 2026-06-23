import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { CartItem } from '../../../models';
import {
  applyCoupon,
  removeFromCart,
  updateQuantity
} from '../../../store/cart/cart.actions';
import {
  selectCartCoupon,
  selectCartDiscount,
  selectCartError,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal
} from '../../../store/cart/cart.selectors';

@Component({
    selector: 'app-cart-page',
    templateUrl: './cart-page.component.html',
    styleUrls: ['./cart-page.component.scss'],
    standalone: false
})
export class CartPageComponent implements OnInit, OnDestroy {
  items: CartItem[] = [];
  subtotal = 0;
  total = 0;
  discount = 0;
  couponCode = '';
  couponInput = '';
  error: string | null = null;
  private subs = new Subscription();

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.subs.add(this.store.select(selectCartItems).subscribe((i) => (this.items = i)));
    this.subs.add(this.store.select(selectCartSubtotal).subscribe((s) => (this.subtotal = s)));
    this.subs.add(this.store.select(selectCartTotal).subscribe((t) => (this.total = t)));
    this.subs.add(this.store.select(selectCartDiscount).subscribe((d) => (this.discount = d)));
    this.subs.add(this.store.select(selectCartCoupon).subscribe((c) => (this.couponCode = c || '')));
    this.subs.add(this.store.select(selectCartError).subscribe((e) => (this.error = e)));
  }

  updateQty(productId: string, qty: number): void {
    this.store.dispatch(updateQuantity({ productId, quantity: qty }));
  }

  remove(productId: string): void {
    this.store.dispatch(removeFromCart({ productId }));
  }

  applyCouponCode(): void {
    if (this.couponInput.trim()) {
      this.store.dispatch(applyCoupon({ code: this.couponInput.trim() }));
    }
  }

  checkout(): void {
    this.router.navigate(['/checkout']);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
