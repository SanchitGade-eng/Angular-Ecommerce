import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ProductFilter } from '../../../models';
import { ProductService } from '../../../core/services/product.service';
import { Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({
    selector: 'app-product-filters',
    templateUrl: './product-filters.component.html',
    styleUrls: ['./product-filters.component.scss'],
    standalone: false
})
export class ProductFiltersComponent implements OnInit {
  @Input() filter: ProductFilter = {};
  @Output() filterChange = new EventEmitter<ProductFilter>();

  form!: FormGroup;
  categories: string[] = [];
  brands: string[] = [];
  private subs = new Subscription();

  sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
    { value: 'rating', label: 'Rating' }
  ];

  constructor(private fb: FormBuilder, private productService: ProductService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      search: [this.filter.search || ''],
      category: [this.filter.category || ''],
      brand: [this.filter.brand || ''],
      minPrice: [this.filter.minPrice ?? null],
      maxPrice: [this.filter.maxPrice ?? null],
      sortBy: [this.filter.sortBy || 'name'],
      sortOrder: [this.filter.sortOrder || 'asc']
    });

    this.productService.getCategories().subscribe((c) => (this.categories = c));
    this.productService.getBrands().subscribe((b) => (this.brands = b));

    this.subs.add(
      this.form.valueChanges.pipe(debounceTime(400)).subscribe((v) => {
        const filter: ProductFilter = {
          ...v,
          category: v.category || undefined,
          brand: v.brand || undefined,
          search: v.search || undefined
        };
        this.filterChange.emit(filter);
      })
    );
  }

  clear(): void {
    this.form.reset({
      search: '',
      category: '',
      brand: '',
      minPrice: null,
      maxPrice: null,
      sortBy: 'name',
      sortOrder: 'asc'
    });
  }
}
