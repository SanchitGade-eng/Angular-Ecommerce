import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Product, ProductFilter } from '../../../models';
import { addToCart } from '../../../store/cart/cart.actions';
import { loadProducts, setFilter, toggleWishlist } from '../../../store/products/products.actions';
import {
  selectProductFilter,
  selectProductList,
  selectProductsLoading,
  selectProductsTotal,
  selectWishlistIds
} from '../../../store/products/products.selectors';

@Component({
    selector: 'app-product-list',
    templateUrl: './product-list.component.html',
    styleUrls: ['./product-list.component.scss'],
    standalone: false
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  wishlistIds: string[] = [];
  loading = false;
  total = 0;
  filter: ProductFilter = { page: 1, pageSize: 8 };
  currentPage = 1;
  pageSize = 8;
  useInfiniteScroll = false;
  private subs = new Subscription();

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts({ filter: this.filter }));

    this.subs.add(this.store.select(selectProductList).subscribe((p) => (this.products = p)));
    this.subs.add(this.store.select(selectWishlistIds).subscribe((ids) => (this.wishlistIds = ids)));
    this.subs.add(this.store.select(selectProductsLoading).subscribe((l) => (this.loading = l)));
    this.subs.add(this.store.select(selectProductsTotal).subscribe((t) => (this.total = t)));
    this.subs.add(this.store.select(selectProductFilter).subscribe((f) => (this.filter = { ...this.filter, ...f })));
  }

  onFilterChange(filter: ProductFilter): void {
    this.filter = { ...filter, page: 1, pageSize: this.pageSize };
    this.currentPage = 1;
    this.store.dispatch(setFilter({ filter: this.filter }));
    this.store.dispatch(loadProducts({ filter: this.filter }));
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.filter = { ...this.filter, page, pageSize: this.pageSize };
    this.store.dispatch(loadProducts({ filter: this.filter }));
  }

  onScroll(): void {
    if (!this.useInfiniteScroll || this.loading || this.products.length >= this.total) {
      return;
    }
    this.currentPage++;
    const nextFilter = { ...this.filter, page: this.currentPage };
    this.store.dispatch(loadProducts({ filter: nextFilter }));
  }

  addToCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));
  }

  onToggleWishlist(id: string): void {
    this.store.dispatch(toggleWishlist({ productId: id }));
  }

  viewDetail(id: string): void {
    this.router.navigate(['/products', id]);
  }

  trackById(_index: number, product: Product): string {
    return product.id;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
