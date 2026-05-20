import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { PaymentResult } from '../../models';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  /** Razorpay mock — simulates modal payment flow */
  processRazorpayPayment(amount: number, forceFail = false): Observable<PaymentResult> {
    if (forceFail) {
      return throwError(() => new Error('Payment declined by bank (mock)')).pipe(delay(2000));
    }
    const success = Math.random() > 0.1;
    if (!success) {
      return throwError(() => new Error('Payment failed. Please try again.')).pipe(delay(2000));
    }
    return of({
      success: true,
      transactionId: 'pay_rzp_mock_' + Date.now(),
      message: 'Payment successful via Razorpay (simulated)',
      amount
    }).pipe(delay(2000));
  }
}
