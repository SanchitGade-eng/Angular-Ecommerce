import { Component } from '@angular/core';

@Component({
    selector: 'app-admin-layout',
    templateUrl: './admin-layout.component.html',
    styleUrls: ['./admin-layout.component.scss'],
    standalone: false
})
export class AdminLayoutComponent {
  links = [
    { path: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: 'products', label: 'Products', icon: 'inventory_2' },
    { path: 'users', label: 'Users', icon: 'people' },
    { path: 'orders', label: 'Orders', icon: 'receipt_long' },
    { path: 'analytics', label: 'Analytics', icon: 'bar_chart' },
    { path: 'inventory', label: 'Inventory', icon: 'warehouse' }
  ];
}
