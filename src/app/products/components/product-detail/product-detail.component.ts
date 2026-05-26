import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Product } from '../../../models';
import { addToCart } from '../../../store/cart/cart.actions';
import { toggleWishlist } from '../../../store/products/products.actions';
import { selectSelectedProduct, selectWishlistIds } from '../../../store/products/products.selectors';

@Component({
    selector: 'app-product-detail',
    templateUrl: './product-detail.component.html',
    styleUrls: ['./product-detail.component.scss'],
    standalone: false
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product: Product | null = null;
  quantity = 1;
  selectedImage = 0;
  inWishlist = false;
  private subs = new Subscription();

  constructor(private route: ActivatedRoute, private store: Store) {}

  ngOnInit(): void {
    const resolved = this.route.snapshot.data['product'] as Product | null;
    if (resolved) {
      this.product = resolved;
      this.selectedImage = 0;
    }
    this.subs.add(
      this.store.select(selectSelectedProduct).subscribe((p) => {
        if (p) {
          this.product = p;
        }
      })
    );
    this.subs.add(
      this.store.select(selectWishlistIds).subscribe((ids) => {
        this.inWishlist = this.product ? ids.includes(this.product.id) : false;
      })
    );
  }

  get displayPrice(): number {
    return this.product ? (this.product.salePrice ?? this.product.price) : 0;
  }

  get thumbImage(): string {
    return this.product?.images[this.selectedImage] || '';
  }

  addToCart(): void {
    if (this.product) {
      this.store.dispatch(addToCart({ product: this.product, quantity: this.quantity }));
    }
  }

  toggleWish(): void {
    if (this.product) {
      this.store.dispatch(toggleWishlist({ productId: this.product.id }));
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
