import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Address } from '../../../models';

@Component({
    selector: 'app-address-form',
    templateUrl: './address-form.component.html',
    styleUrls: ['./address-form.component.scss'],
    standalone: false
})
export class AddressFormComponent implements OnInit {
  @Output() addressValid = new EventEmitter<Address | null>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      line1: ['', Validators.required],
      line2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['India', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]]
    });

    this.form.statusChanges.subscribe(() => this.emitAddress());
    this.form.valueChanges.subscribe(() => this.emitAddress());
  }

  private emitAddress(): void {
    if (this.form.valid) {
      this.addressValid.emit(this.form.value as Address);
    } else {
      this.addressValid.emit(null);
    }
  }
}
