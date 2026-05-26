import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PaymentModalComponent, PaymentModalData } from '../../../features/payment/components/payment-modal/payment-modal.component';

@Component({
    selector: 'app-payment-step',
    templateUrl: './payment-step.component.html',
    styleUrls: ['./payment-step.component.scss'],
    standalone: false
})
export class PaymentStepComponent {
  @Input() amount = 0;
  @Output() paymentComplete = new EventEmitter<{ transactionId: string; method: string }>();

  paymentMethod = 'razorpay';

  constructor(private dialog: MatDialog) {}

  pay(): void {
    if (this.paymentMethod === 'cod') {
      this.paymentComplete.emit({
        transactionId: 'cod_' + Date.now(),
        method: 'cod'
      });
      return;
    }
    const ref = this.dialog.open(PaymentModalComponent, {
      width: '420px',
      disableClose: true,
      data: { amount: this.amount, method: this.paymentMethod } as PaymentModalData
    });
    ref.afterClosed().subscribe((result) => {
      if (result?.success) {
        this.paymentComplete.emit({
          transactionId: result.transactionId,
          method: this.paymentMethod
        });
      }
    });
  }
}
