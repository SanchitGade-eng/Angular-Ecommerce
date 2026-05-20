import { Product } from './product.model';

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
}

export interface CartState {
  items: CartItem[];
  couponCode?: string;
  discountPercent: number;
}

export interface CouponResult {
  valid: boolean;
  code: string;
  discountPercent: number;
  message: string;
}
