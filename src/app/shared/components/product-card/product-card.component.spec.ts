import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ProductCardComponent } from './product-card.component';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCardComponent, TruncatePipe, CurrencyFormatPipe, HighlightDirective],
      schemas: [NO_ERRORS_SCHEMA] // Legacy: suppress child component deps
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
    component.product = {
      id: 'p1', sku: 'S', name: 'Test Product', description: 'desc',
      price: 50, category: 'Cat', brand: 'Brand', stock: 5,
      rating: 4, reviewCount: 10, images: ['img.jpg'], tags: []
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use sale price when available', () => {
    component.product.salePrice = 40;
    expect(component.displayPrice).toBe(40);
  });

  it('should emit addToCart', () => {
    spyOn(component.addToCart, 'emit');
    component.onAdd();
    expect(component.addToCart.emit).toHaveBeenCalledWith(component.product);
  });
});
