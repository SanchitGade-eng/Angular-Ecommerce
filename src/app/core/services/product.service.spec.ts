import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { MockApiService } from './mock-api.service';
import { environment } from '../../../environments/environment';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const products = [
    {
      id: 'p001',
      sku: 'ENT-LAP-001',
      name: 'Enterprise Pro Laptop 15',
      description: 'High-performance business laptop',
      price: 1299.99,
      category: 'Electronics',
      brand: 'TechCorp',
      stock: 45,
      rating: 4.6,
      reviewCount: 128,
      images: ['img.jpg'],
      tags: ['laptop']
    },
    {
      id: 'p002',
      sku: 'ENT-MON-002',
      name: 'UltraWide Monitor 34',
      description: '34-inch curved display',
      price: 599.99,
      category: 'Electronics',
      brand: 'ViewMax',
      stock: 120,
      rating: 4.4,
      reviewCount: 89,
      images: ['img.jpg'],
      tags: ['monitor']
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [ProductService, MockApiService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load products', fakeAsync(() => {
    let count = 0;
    service.getProducts().subscribe((res) => {
      count = res.items.length;
    });
    httpMock.expectOne('assets/data/products.json').flush(products);
    tick(environment.mockDelay);
    expect(count).toBeGreaterThan(0);
  }));

  it('should filter by search', fakeAsync(() => {
    let names: string[] = [];
    service.getProducts({ search: 'Laptop' }).subscribe((res) => {
      names = res.items.map((p) => p.name);
    });
    httpMock.expectOne('assets/data/products.json').flush(products);
    tick(environment.mockDelay);
    expect(names.every((n) => n.toLowerCase().includes('laptop'))).toBeTrue();
  }));

  it('should get product by id p001', fakeAsync(() => {
    let sku = '';
    service.getProductById('p001').subscribe((p) => {
      sku = p.sku;
    });
    httpMock.expectOne('assets/data/products.json').flush(products);
    tick(environment.mockDelay);
    expect(sku).toBe('ENT-LAP-001');
  }));
});
