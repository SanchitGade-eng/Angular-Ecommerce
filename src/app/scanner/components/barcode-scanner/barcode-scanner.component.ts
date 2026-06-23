import { Component, OnDestroy, OnInit } from '@angular/core';
import { BrowserMultiFormatReader, IScannerControls } from '@zxing/browser';
import { Store } from '@ngrx/store';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../../core/services/product.service';
import { addToCart } from '../../../store/cart/cart.actions';

@Component({
    selector: 'app-barcode-scanner',
    templateUrl: './barcode-scanner.component.html',
    styleUrls: ['./barcode-scanner.component.scss'],
    standalone: false
})
export class BarcodeScannerComponent implements OnInit, OnDestroy {
  private reader = new BrowserMultiFormatReader();
  private controls: IScannerControls | null = null;
  scanning = false;
  lastCode = '';
  statusMessage = 'Point camera at barcode';
  devices: MediaDeviceInfo[] = [];
  selectedDeviceId = '';

  constructor(
    private productService: ProductService,
    private store: Store,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    BrowserMultiFormatReader.listVideoInputDevices().then((devices) => {
      this.devices = devices;
      if (devices.length) {
        this.selectedDeviceId = devices[0].deviceId;
      }
    });
  }

  async startScan(): Promise<void> {
    this.scanning = true;
    this.statusMessage = 'Scanning...';
    try {
      this.controls = await this.reader.decodeFromVideoDevice(
        this.selectedDeviceId || undefined,
        'scanner-video',
        (result, _err, ctrl) => {
          if (result) {
            const code = result.getText();
            this.lastCode = code;
            this.statusMessage = 'Detected: ' + code;
            ctrl?.stop();
            this.scanning = false;
            this.lookupAndAdd(code);
          }
        }
      );
    } catch (e) {
      this.scanning = false;
      this.statusMessage = 'Camera access denied or unavailable';
    }
  }

  stopScan(): void {
    this.controls?.stop();
    this.scanning = false;
    this.statusMessage = 'Scanner stopped';
  }

  lookupAndAdd(barcode: string): void {
    this.productService.getProductByBarcode(barcode).subscribe({
      next: (product) => {
        if (product) {
          this.store.dispatch(addToCart({ product }));
          this.snackBar.open('Added ' + product.name + ' to cart', 'OK', { duration: 3000 });
        } else {
          this.snackBar.open('No product found for barcode: ' + barcode, 'Close', { duration: 4000 });
        }
      },
      error: () => this.snackBar.open('Lookup failed', 'Close', { duration: 3000 })
    });
  }

  ngOnDestroy(): void {
    this.stopScan();
  }
}
