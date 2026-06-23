import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Address } from '../../../models';
import { clearCart } from '../../../store/cart/cart.actions';
import { selectCartItems } from '../../../store/cart/cart.selectors';
import { placeOrder } from '../../../store/orders/orders.actions';

@Component({
    selector: 'app-checkout-wizard',
    templateUrl: './checkout-wizard.component.html',
    styleUrls: ['./checkout-wizard.component.scss'],
    standalone: false
})
export class CheckoutWizardComponent implements OnInit, OnDestroy {
  @ViewChild('stepper') stepper!: MatStepper;

  address: Address | null = null;
  paymentDone = false;
  transactionId = '';
  hasItems = false;
  private subs = new Subscription();

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.subs.add(this.store.select(selectCartItems).subscribe((items) => {
      this.hasItems = items.length > 0;
      if (!items.length) {
        this.router.navigate(['/cart']);
      }
    }));
  }

  onAddress(addr: Address | null): void {
    this.address = addr;
  }

  onPaymentComplete(result: { transactionId: string; method: string }): void {
    this.paymentDone = true;
    this.transactionId = result.transactionId;
    if (this.address) {
      this.store.dispatch(
        placeOrder({ address: this.address, paymentMethod: result.method })
      );
      this.store.dispatch(clearCart());
    }
    this.stepper.next();
  }

  finish(): void {
    this.router.navigate(['/products']);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
