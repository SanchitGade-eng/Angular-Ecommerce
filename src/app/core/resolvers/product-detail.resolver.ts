import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { Product } from '../../models';
import { loadProductDetail } from '../../store/products/products.actions';
import { selectSelectedProduct } from '../../store/products/products.selectors';
import { filter, take, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ProductDetailResolver implements Resolve<Product | null> {
  constructor(private store: Store) {}

  resolve(route: ActivatedRouteSnapshot): Observable<Product | null> {
    const id = route.paramMap.get('id')!;
    this.store.dispatch(loadProductDetail({ id }));
    return this.store.select(selectSelectedProduct).pipe(
      filter((p): p is Product => !!p),
      take(1),
      map((p) => p)
    );
  }
}
