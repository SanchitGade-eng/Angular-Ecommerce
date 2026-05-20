import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.reducer';

export const selectOrdersState = createFeatureSelector<OrdersState>('orders');

export const selectAllOrders = createSelector(selectOrdersState, (s) => s.orders);
export const selectCurrentOrder = createSelector(selectOrdersState, (s) => s.currentOrder);
export const selectPaymentProcessing = createSelector(selectOrdersState, (s) => s.paymentProcessing);
export const selectOrdersLoading = createSelector(selectOrdersState, (s) => s.loading);
