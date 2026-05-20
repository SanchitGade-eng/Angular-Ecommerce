import { createReducer, on } from '@ngrx/store';
import { Order } from '../../models';
import * as OrdersActions from './orders.actions';

export interface OrdersState {
  orders: Order[];
  currentOrder: Order | null;
  paymentProcessing: boolean;
  loading: boolean;
  error: string | null;
}

export const initialOrdersState: OrdersState = {
  orders: [],
  currentOrder: null,
  paymentProcessing: false,
  loading: false,
  error: null
};

export const ordersReducer = createReducer(
  initialOrdersState,
  on(OrdersActions.loadOrders, (state) => ({ ...state, loading: true })),
  on(OrdersActions.loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    loading: false
  })),
  on(OrdersActions.placeOrder, (state) => ({ ...state, loading: true, error: null })),
  on(OrdersActions.placeOrderSuccess, (state, { order }) => ({
    ...state,
    currentOrder: order,
    orders: [order, ...state.orders],
    loading: false
  })),
  on(OrdersActions.processPayment, (state) => ({ ...state, paymentProcessing: true })),
  on(OrdersActions.processPaymentSuccess, (state) => ({
    ...state,
    paymentProcessing: false
  })),
  on(OrdersActions.processPaymentFailure, (state, { error }) => ({
    ...state,
    paymentProcessing: false,
    error
  }))
);
