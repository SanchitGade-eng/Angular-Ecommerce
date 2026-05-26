import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models';

@Component({
    selector: 'app-product-card',
    templateUrl: './product-card.component.html',
    styleUrls: ['./product-card.component.scss'],
    standalone: false
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() inWishlist = false;
  @Output() addToCart = new EventEmitter<Product>();
  @Output() toggleWishlist = new EventEmitter<string>();
  @Output() viewDetail = new EventEmitter<string>();

  get displayPrice(): number {
    return this.product.salePrice ?? this.product.price;
  }

  onAdd(): void {
    this.addToCart.emit(this.product);
  }
}
