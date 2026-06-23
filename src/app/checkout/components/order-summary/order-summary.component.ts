import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { CartItem } from '../../../models';
import {
  selectCartDiscount,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal
} from '../../../store/cart/cart.selectors';

@Component({
    selector: 'app-order-summary',
    templateUrl: './order-summary.component.html',
    styleUrls: ['./order-summary.component.scss'],
    standalone: false
})
export class OrderSummaryComponent implements OnInit, OnDestroy {
  @Input() showItems = true;

  items: CartItem[] = [];
  subtotal = 0;
  total = 0;
  discount = 0;
  shipping = 49;
  taxRate = 0.18;
  private subs = new Subscription();

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.subs.add(this.store.select(selectCartItems).subscribe((i) => (this.items = i)));
    this.subs.add(this.store.select(selectCartSubtotal).subscribe((s) => (this.subtotal = s)));
    this.subs.add(this.store.select(selectCartTotal).subscribe((t) => (this.total = t)));
    this.subs.add(this.store.select(selectCartDiscount).subscribe((d) => (this.discount = d)));
  }

  get tax(): number {
    return this.subtotal * this.taxRate;
  }

  get grandTotal(): number {
    return this.total + this.shipping + this.tax;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
