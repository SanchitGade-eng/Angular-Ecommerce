import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { PaymentService } from '../../../../core/services/payment.service';

export interface PaymentModalData {
  amount: number;
  method: string;
}

@Component({
    selector: 'app-payment-modal',
    templateUrl: './payment-modal.component.html',
    styleUrls: ['./payment-modal.component.scss'],
    standalone: false
})
export class PaymentModalComponent implements OnInit, OnDestroy {
  loading = false;
  status: 'idle' | 'processing' | 'success' | 'failure' = 'idle';
  message = '';
  transactionId = '';
  private subs = new Subscription();

  constructor(
    public dialogRef: MatDialogRef<PaymentModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: PaymentModalData,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.message = 'Razorpay checkout (simulated)';
  }

  pay(): void {
    this.loading = true;
    this.status = 'processing';
    this.subs.add(
      this.paymentService.processRazorpayPayment(this.data.amount).subscribe({
        next: (result) => {
          this.loading = false;
          this.status = 'success';
          this.transactionId = result.transactionId;
          this.message = result.message;
        },
        error: (err) => {
          this.loading = false;
          this.status = 'failure';
          this.message = err.message || 'Payment failed';
        }
      })
    );
  }

  close(): void {
    this.dialogRef.close();
  }

  confirm(): void {
    this.dialogRef.close({
      success: true,
      transactionId: this.transactionId
    });
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
