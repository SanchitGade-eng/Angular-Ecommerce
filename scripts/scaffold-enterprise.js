/**
 * Enterprise E-Commerce scaffold generator
 * Run: node scripts/scaffold-enterprise.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'src', 'app');
const ASSETS = path.join(__dirname, '..', 'src', 'assets');
const ENV = path.join(__dirname, '..', 'src', 'environments');

function mkdirp(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function write(rel, content) {
  const full = path.join(__dirname, '..', rel);
  mkdirp(path.dirname(full));
  fs.writeFileSync(full, content, 'utf8');
  console.log('Wrote', rel);
}

// Create directory structure
const dirs = [
  'core/guards', 'core/interceptors', 'core/services', 'core/resolvers',
  'shared/directives', 'shared/pipes', 'shared/components/confirm-dialog',
  'shared/components/rating-stars', 'shared/components/product-card',
  'shared/components/skeleton-grid', 'layout/components/header',
  'layout/components/sidebar', 'layout/components/footer', 'layout/components/cart-sidebar',
  'auth/components/login', 'auth/components/register', 'auth/components/forgot-password',
  'products/components/product-list', 'products/components/product-detail',
  'products/components/product-filters', 'products/components/wishlist',
  'cart/components/cart-page', 'checkout/components/checkout-wizard',
  'checkout/components/address-form', 'checkout/components/payment-step',
  'checkout/components/order-summary', 'scanner/components/barcode-scanner',
  'admin/components/dashboard', 'admin/components/product-crud',
  'admin/components/user-management', 'admin/components/orders-dashboard',
  'admin/components/analytics', 'admin/components/inventory',
  'store/auth', 'store/cart', 'store/products', 'store/orders',
  'models', 'features/payment/components/payment-modal',
  'core/dynamic-form'
];
dirs.forEach(d => mkdirp(path.join(ROOT, d)));
mkdirp(ASSETS);
mkdirp(path.join(ASSETS, 'data'));
mkdirp(ENV);

console.log('Scaffold directories created.');
