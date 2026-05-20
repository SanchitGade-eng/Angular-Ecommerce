import { CurrencyFormatPipe } from './currency-format.pipe';

describe('CurrencyFormatPipe', () => {
  const pipe = new CurrencyFormatPipe();

  it('should format USD', () => {
    expect(pipe.transform(99.5)).toContain('99');
  });

  it('should return empty for null', () => {
    expect(pipe.transform(null)).toBe('');
  });
});
