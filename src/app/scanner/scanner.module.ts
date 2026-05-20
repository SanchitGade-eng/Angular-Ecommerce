import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { ScannerRoutingModule } from './scanner-routing.module';
import { BarcodeScannerComponent } from './components/barcode-scanner/barcode-scanner.component';

@NgModule({
  declarations: [BarcodeScannerComponent],
  imports: [SharedModule, ScannerRoutingModule]
})
export class ScannerModule {}
