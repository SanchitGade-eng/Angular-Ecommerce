import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Order } from '../../../models';
import { loadOrders } from '../../../store/orders/orders.actions';
import { selectAllOrders } from '../../../store/orders/orders.selectors';

@Component({
    selector: 'app-orders-dashboard',
    templateUrl: './orders-dashboard.component.html',
    styleUrls: ['./orders-dashboard.component.scss'],
    standalone: false
})
export class OrdersDashboardComponent implements OnInit, OnDestroy {
  displayedColumns = ['id', 'status', 'total', 'payment', 'createdAt'];
  dataSource = new MatTableDataSource<Order>([]);
  private subs = new Subscription();

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(loadOrders());
    this.subs.add(
      this.store.select(selectAllOrders).subscribe((orders) => {
        this.dataSource.data = orders;
      })
    );
  }

  formatDate(iso: string): string {
    return moment(iso).format('MMM D, YYYY HH:mm');
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
