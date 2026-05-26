import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Product } from '../../../models';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { loadProducts } from '../../../store/products/products.actions';
import { selectProductList } from '../../../store/products/products.selectors';

@Component({
    selector: 'app-inventory',
    templateUrl: './inventory.component.html',
    styleUrls: ['./inventory.component.scss'],
    standalone: false
})
export class InventoryComponent implements OnInit, OnDestroy {
  displayedColumns = ['sku', 'name', 'stock', 'status'];
  dataSource = new MatTableDataSource<Product>([]);
  alerts: Array<{ sku: string; name: string; stock: number; threshold: number }> = [];
  private subs = new Subscription();

  constructor(private store: Store, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts({ filter: { pageSize: 100 } }));
    this.subs.add(
      this.store.select(selectProductList).subscribe((products) => {
        this.dataSource.data = products;
      })
    );
    this.analytics.getDashboardData().subscribe((d) => (this.alerts = d.inventoryAlerts));
  }

  stockStatus(stock: number): string {
    if (stock < 30) {
      return 'low';
    }
    if (stock < 60) {
      return 'medium';
    }
    return 'ok';
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
