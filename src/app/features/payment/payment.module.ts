import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { PaymentModalComponent } from './components/payment-modal/payment-modal.component';

@NgModule({
  declarations: [PaymentModalComponent],
  imports: [SharedModule],
  exports: [PaymentModalComponent]
})
export class PaymentModule {}
