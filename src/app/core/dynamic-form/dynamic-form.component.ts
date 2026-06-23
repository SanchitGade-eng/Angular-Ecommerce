import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicFieldConfig, DynamicFormService } from '../services/dynamic-form.service';

@Component({
    selector: 'app-dynamic-form',
    templateUrl: './dynamic-form.component.html',
    styleUrls: ['./dynamic-form.component.scss'],
    standalone: false
})
export class DynamicFormComponent implements OnInit, OnChanges {
  @Input() fields: DynamicFieldConfig[] = [];
  @Input() submitLabel = 'Submit';
  @Output() formSubmit = new EventEmitter<Record<string, unknown>>();

  form!: FormGroup;

  constructor(private dynamicFormService: DynamicFormService) {}

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['fields'] && !changes['fields'].firstChange) {
      this.buildForm();
    }
  }

  private buildForm(): void {
    if (this.fields?.length) {
      this.form = this.dynamicFormService.toFormGroup(this.fields);
    }
  }

  submit(): void {
    if (this.form?.valid) {
      this.formSubmit.emit(this.form.value);
    } else {
      this.form?.markAllAsTouched();
    }
  }
}
