import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { MockApiService } from './mock-api.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService, MockApiService]
    });
    service = TestBed.inject(ProductService);
  });

  it('should load products', (done) => {
    service.getProducts().subscribe((res) => {
      expect(res.items.length).toBeGreaterThan(0);
      expect(res.total).toBeGreaterThan(0);
      done();
    });
  });

  it('should filter by search', (done) => {
    service.getProducts({ search: 'Laptop' }).subscribe((res) => {
      expect(res.items.every((p) => p.name.toLowerCase().includes('laptop') || p.description.toLowerCase().includes('laptop'))).toBeTrue();
      done();
    });
  });

  // Fragile: depends on mock data order
  it('should get product by id p001', (done) => {
    service.getProductById('p001').subscribe((p) => {
      expect(p.sku).toBe('ENT-LAP-001');
      done();
    });
  });
});
