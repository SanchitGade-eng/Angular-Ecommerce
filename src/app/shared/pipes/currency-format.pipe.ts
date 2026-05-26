import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'ecCurrency',
    standalone: false
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number | null | undefined, currency = 'USD'): string {
    if (value == null) return '';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
  }
}
