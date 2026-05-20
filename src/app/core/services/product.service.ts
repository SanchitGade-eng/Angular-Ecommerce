import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product, ProductFilter, ProductListResponse } from '../../models';
import { MockApiService } from './mock-api.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private allProducts: Product[] = [];

  constructor(private mockApi: MockApiService) {}

  getProducts(filter: ProductFilter = {}): Observable<ProductListResponse> {
    return this.mockApi.getJson<Product[]>('products.json').pipe(
      map((products) => {
        this.allProducts = products;
        let filtered = [...products];
        if (filter.search) {
          const q = filter.search.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q) ||
              p.sku.toLowerCase().includes(q)
          );
        }
        if (filter.category) {
          filtered = filtered.filter((p) => p.category === filter.category);
        }
        if (filter.brand) {
          filtered = filtered.filter((p) => p.brand === filter.brand);
        }
        if (filter.minPrice != null) {
          filtered = filtered.filter((p) => (p.salePrice ?? p.price) >= filter.minPrice!);
        }
        if (filter.maxPrice != null) {
          filtered = filtered.filter((p) => (p.salePrice ?? p.price) <= filter.maxPrice!);
        }
        if (filter.sortBy) {
          filtered.sort((a, b) => {
            let cmp = 0;
            switch (filter.sortBy) {
              case 'price':
                cmp = (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
                break;
              case 'name':
                cmp = a.name.localeCompare(b.name);
                break;
              case 'rating':
                cmp = a.rating - b.rating;
                break;
              default:
                cmp = 0;
            }
            return filter.sortOrder === 'desc' ? -cmp : cmp;
          });
        }
        const page = filter.page || 1;
        const pageSize = filter.pageSize || 8;
        const start = (page - 1) * pageSize;
        const items = filtered.slice(start, start + pageSize);
        return { items, total: filtered.length, page, pageSize };
      })
    );
  }

  getProductById(id: string): Observable<Product> {
    return this.mockApi.getJson<Product[]>('products.json').pipe(
      map((products) => {
        const product = products.find((p) => p.id === id);
        if (!product) {
          throw new Error('Product not found');
        }
        return product;
      })
    );
  }

  getProductByBarcode(barcode: string): Observable<Product | null> {
    return this.mockApi.getJson<Product[]>('products.json').pipe(
      map((products) => products.find((p) => p.barcode === barcode) || null)
    );
  }

  getCategories(): Observable<string[]> {
    return this.mockApi.getJson<Product[]>('products.json').pipe(
      map((products) => [...new Set(products.map((p) => p.category))].sort())
    );
  }

  getBrands(): Observable<string[]> {
    return this.mockApi.getJson<Product[]>('products.json').pipe(
      map((products) => [...new Set(products.map((p) => p.brand))].sort())
    );
  }

  // Admin CRUD mock
  saveProduct(product: Product): Observable<Product> {
    return this.mockApi.simulate(product, 500);
  }

  deleteProduct(id: string): Observable<boolean> {
    return this.mockApi.simulate(true, 500);
  }
}
