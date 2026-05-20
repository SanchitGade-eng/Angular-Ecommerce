import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { CartItem, CouponResult } from '../../models';

const COUPONS: Record<string, number> = {
  SAVE10: 10,
  ENTERPRISE20: 20,
  WELCOME15: 15
};

@Injectable({ providedIn: 'root' })
export class CartService {
  loadFromStorage(): { items: CartItem[]; discountPercent: number; couponCode?: string } {
    const raw = localStorage.getItem(environment.cartStorageKey);
    if (raw) {
      return JSON.parse(raw);
    }
    return { items: [], discountPercent: 0 };
  }

  saveToStorage(items: CartItem[], discountPercent: number, couponCode?: string): void {
    localStorage.setItem(
      environment.cartStorageKey,
      JSON.stringify({ items, discountPercent, couponCode })
    );
  }

  validateCoupon(code: string): Observable<CouponResult> {
    const upper = code.toUpperCase();
    const discount = COUPONS[upper];
    if (discount) {
      return of({
        valid: true,
        code: upper,
        discountPercent: discount,
        message: `Coupon applied: ${discount}% off`
      }).pipe(delay(600));
    }
    return throwError(() => new Error('Invalid coupon code')).pipe(delay(600));
  }
}
