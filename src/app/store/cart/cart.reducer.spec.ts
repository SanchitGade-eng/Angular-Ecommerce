import { cartReducer, initialCartState } from './cart.reducer';
import * as CartActions from './cart.actions';

const mockProduct = {
  id: 'p1', sku: 'S1', name: 'Test', description: 'd', price: 100,
  category: 'C', brand: 'B', stock: 10, rating: 4, reviewCount: 1, images: [], tags: []
};

describe('CartReducer', () => {
  it('should add item to cart', () => {
    const state = cartReducer(initialCartState, CartActions.addToCart({ product: mockProduct }));
    expect(state.items.length).toBe(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it('should increment quantity for existing item', () => {
    let state = cartReducer(initialCartState, CartActions.addToCart({ product: mockProduct }));
    state = cartReducer(state, CartActions.addToCart({ product: mockProduct, quantity: 2 }));
    expect(state.items[0].quantity).toBe(3);
  });

  it('should remove item', () => {
    let state = cartReducer(initialCartState, CartActions.addToCart({ product: mockProduct }));
    state = cartReducer(state, CartActions.removeFromCart({ productId: 'p1' }));
    expect(state.items.length).toBe(0);
  });
});
