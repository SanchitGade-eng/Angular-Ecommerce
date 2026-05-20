import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface DynamicFieldConfig {
  key: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'select' | 'textarea';
  value?: unknown;
  options?: { value: string; label: string }[];
  required?: boolean;
}

@Injectable({ providedIn: 'root' })
export class DynamicFormService {
  toFormGroup(fields: DynamicFieldConfig[]): FormGroup {
    const group: Record<string, FormControl> = {};
    fields.forEach((f) => {
      const validators = f.required ? [Validators.required] : [];
      group[f.key] = new FormControl(f.value ?? '', validators);
    });
    return new FormGroup(group);
  }
}
