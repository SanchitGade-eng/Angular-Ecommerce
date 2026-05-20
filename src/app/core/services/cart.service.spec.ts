import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
    localStorage.clear();
  });

  it('should validate SAVE10 coupon', (done) => {
    service.validateCoupon('save10').subscribe((r) => {
      expect(r.valid).toBeTrue();
      expect(r.discountPercent).toBe(10);
      done();
    });
  });

  it('should reject invalid coupon', (done) => {
    service.validateCoupon('INVALID').subscribe({
      next: () => fail('expected error'),
      error: () => done()
    });
  });
});
