import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from '../core/guards/admin.guard';
import { AdminLayoutComponent } from './components/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductCrudComponent } from './components/product-crud/product-crud.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { OrdersDashboardComponent } from './components/orders-dashboard/orders-dashboard.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { InventoryComponent } from './components/inventory/inventory.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [RoleGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'products', component: ProductCrudComponent },
      { path: 'users', component: UserManagementComponent },
      { path: 'orders', component: OrdersDashboardComponent },
      { path: 'analytics', component: AnalyticsComponent },
      { path: 'inventory', component: InventoryComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
