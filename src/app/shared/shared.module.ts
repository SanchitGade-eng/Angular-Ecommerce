import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { TimeAgoPipe } from './pipes/time-ago.pipe';
import { HighlightDirective } from './directives/highlight.directive';
import { PermissionDirective } from './directives/permission.directive';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { RatingStarsComponent } from './components/rating-stars/rating-stars.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';

const MATERIAL = [
  MatButtonModule, MatCardModule, MatIconModule, MatInputModule, MatFormFieldModule,
  MatSelectModule, MatDialogModule, MatSnackBarModule, MatToolbarModule, MatSidenavModule,
  MatListModule, MatBadgeModule, MatMenuModule, MatTabsModule, MatStepperModule,
  MatTableModule, MatPaginatorModule, MatSortModule, MatChipsModule, MatProgressSpinnerModule,
  MatCheckboxModule, MatSlideToggleModule, MatTooltipModule, MatDividerModule, MatRadioModule
];

const DECLARATIONS = [
  CurrencyFormatPipe, TruncatePipe, TimeAgoPipe,
  HighlightDirective, PermissionDirective,
  ProductCardComponent, RatingStarsComponent, ConfirmDialogComponent
];

@NgModule({
  declarations: DECLARATIONS,
  imports: [
    CommonModule, RouterModule, FormsModule, ReactiveFormsModule,
    ...MATERIAL,
    NgxPaginationModule,
    NgxMaskDirective,
    NgxSkeletonLoaderModule,
    InfiniteScrollModule
  ],
  providers: [provideNgxMask()],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    ...MATERIAL,
    ...DECLARATIONS,
    NgxPaginationModule,
    NgxMaskDirective,
    NgxSkeletonLoaderModule,
    InfiniteScrollModule
  ]
})
export class SharedModule {}
