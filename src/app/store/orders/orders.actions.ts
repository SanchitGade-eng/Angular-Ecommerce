import { createAction, props } from '@ngrx/store';
import { Address, Order, PaymentResult } from '../../models';

export const loadOrders = createAction('[Orders] Load Orders');
export const loadOrdersSuccess = createAction('[Orders] Load Orders Success', props<{ orders: Order[] }>());
export const loadOrdersFailure = createAction('[Orders] Load Orders Failure', props<{ error: string }>());

export const placeOrder = createAction('[Orders] Place Order', props<{ address: Address; paymentMethod: string }>());
export const placeOrderSuccess = createAction('[Orders] Place Order Success', props<{ order: Order }>());
export const placeOrderFailure = createAction('[Orders] Place Order Failure', props<{ error: string }>());

export const processPayment = createAction('[Orders] Process Payment', props<{ amount: number }>());
export const processPaymentSuccess = createAction('[Orders] Process Payment Success', props<{ result: PaymentResult }>());
export const processPaymentFailure = createAction('[Orders] Process Payment Failure', props<{ error: string }>());
