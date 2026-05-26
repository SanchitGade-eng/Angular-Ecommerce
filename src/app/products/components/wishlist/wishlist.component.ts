import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Product } from '../../../models';
import { addToCart } from '../../../store/cart/cart.actions';
import { loadProducts, loadWishlist, toggleWishlist } from '../../../store/products/products.actions';
import { selectWishlistProducts } from '../../../store/products/products.selectors';

@Component({
    selector: 'app-wishlist',
    templateUrl: './wishlist.component.html',
    styleUrls: ['./wishlist.component.scss'],
    standalone: false
})
export class WishlistComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  private subs = new Subscription();

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.store.dispatch(loadWishlist());
    this.store.dispatch(loadProducts({}));
    this.subs.add(this.store.select(selectWishlistProducts).subscribe((p) => (this.products = p)));
  }

  addToCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));
  }

  remove(id: string): void {
    this.store.dispatch(toggleWishlist({ productId: id }));
  }

  viewDetail(id: string): void {
    this.router.navigate(['/products', id]);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
