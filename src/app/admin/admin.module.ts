import { NgModule } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';
import { SharedModule } from '../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminLayoutComponent } from './components/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductCrudComponent } from './components/product-crud/product-crud.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { OrdersDashboardComponent } from './components/orders-dashboard/orders-dashboard.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { InventoryComponent } from './components/inventory/inventory.component';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    DashboardComponent,
    ProductCrudComponent,
    UserManagementComponent,
    OrdersDashboardComponent,
    AnalyticsComponent,
    InventoryComponent
  ],
  imports: [SharedModule, AdminRoutingModule, NgChartsModule]
})
export class AdminModule {}
