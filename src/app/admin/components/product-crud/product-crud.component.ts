import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Product } from '../../../models';
import { ProductService } from '../../../core/services/product.service';
import { loadProducts } from '../../../store/products/products.actions';
import { selectProductList } from '../../../store/products/products.selectors';

@Component({
    selector: 'app-product-crud',
    templateUrl: './product-crud.component.html',
    styleUrls: ['./product-crud.component.scss'],
    standalone: false
})
export class ProductCrudComponent implements OnInit, OnDestroy {
  displayedColumns = ['sku', 'name', 'category', 'price', 'stock', 'actions'];
  dataSource = new MatTableDataSource<Product>([]);
  editing: Product | null = null;
  private subs = new Subscription();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private store: Store,
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts({ filter: { pageSize: 100 } }));
    this.subs.add(
      this.store.select(selectProductList).subscribe((products) => {
        this.dataSource.data = products;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      })
    );
  }

  edit(product: Product): void {
    this.editing = { ...product };
  }

  save(): void {
    if (!this.editing) {
      return;
    }
    this.productService.saveProduct(this.editing).subscribe({
      next: () => {
        this.snackBar.open('Product saved (mock)', 'OK', { duration: 2000 });
        this.editing = null;
        this.store.dispatch(loadProducts({ filter: { pageSize: 100 } }));
      }
    });
  }

  delete(product: Product): void {
    if (confirm('Delete ' + product.name + '?')) {
      this.productService.deleteProduct(product.id).subscribe({
        next: () => {
          this.snackBar.open('Product deleted (mock)', 'OK', { duration: 2000 });
          this.store.dispatch(loadProducts({ filter: { pageSize: 100 } }));
        }
      });
    }
  }

  cancelEdit(): void {
    this.editing = null;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
