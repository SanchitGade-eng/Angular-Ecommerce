import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { PaymentModule } from '../features/payment/payment.module';
import { CheckoutRoutingModule } from './checkout-routing.module';
import { CheckoutWizardComponent } from './components/checkout-wizard/checkout-wizard.component';
import { AddressFormComponent } from './components/address-form/address-form.component';
import { PaymentStepComponent } from './components/payment-step/payment-step.component';
import { OrderSummaryComponent } from './components/order-summary/order-summary.component';

@NgModule({
  declarations: [
    CheckoutWizardComponent,
    AddressFormComponent,
    PaymentStepComponent,
    OrderSummaryComponent
  ],
  imports: [SharedModule, CheckoutRoutingModule, PaymentModule]
})
export class CheckoutModule {}
