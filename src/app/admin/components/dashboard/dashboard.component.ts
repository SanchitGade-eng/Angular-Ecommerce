import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { loadOrders } from '../../../store/orders/orders.actions';
import { selectAllOrders } from '../../../store/orders/orders.selectors';
import { loadProducts } from '../../../store/products/products.actions';
import { selectProductsTotal } from '../../../store/products/products.selectors';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent implements OnInit, OnDestroy {
  productCount = 0;
  orderCount = 0;
  revenue = 0;
  today = moment().format('MMMM D, YYYY');
  private subs = new Subscription();

  constructor(private store: Store, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts({}));
    this.store.dispatch(loadOrders());
    this.subs.add(this.store.select(selectProductsTotal).subscribe((t) => (this.productCount = t)));
    this.subs.add(
      this.store.select(selectAllOrders).subscribe((orders) => {
        this.orderCount = orders.length;
        this.revenue = orders.reduce((s, o) => s + o.total, 0);
      })
    );
    this.analytics.getDashboardData().subscribe((data) => {
      const last = data.revenue.data[data.revenue.data.length - 1];
      if (last && !this.revenue) {
        this.revenue = last;
      }
    });
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
