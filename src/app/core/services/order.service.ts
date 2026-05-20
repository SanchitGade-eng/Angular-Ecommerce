import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Address, CartItem, Order } from '../../models';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private mockApi: MockApiService) {}

  getOrders(): Observable<Order[]> {
    return this.mockApi.getJson<Order[]>('orders.json');
  }

  createOrder(payload: {
    userId: string;
    items: CartItem[];
    total: number;
    address: Address;
    paymentMethod: string;
  }): Observable<Order> {
    const subtotal = payload.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 15;
    const order: Order = {
      id: 'ord' + Date.now(),
      userId: payload.userId,
      items: payload.items,
      subtotal,
      tax,
      shipping,
      discount: 0,
      total: payload.total + tax + shipping,
      status: 'pending',
      shippingAddress: payload.address,
      paymentMethod: payload.paymentMethod,
      createdAt: new Date().toISOString()
    };
    return this.mockApi.simulate(order, 1000);
  }
}
