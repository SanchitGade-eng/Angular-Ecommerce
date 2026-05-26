import { Component, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { register } from '../../../store/auth/auth.actions';
import { selectAuthError, selectAuthLoading, selectIsAuthenticated } from '../../../store/auth/auth.selectors';

function passwordMatch(group: AbstractControl): ValidationErrors | null {
  const pass = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return pass === confirm ? null : { mismatch: true };
}

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
    standalone: false
})
export class RegisterComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  loading = false;
  error: string | null = null;
  private subs = new Subscription();

  constructor(private fb: FormBuilder, private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group(
      {
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required]
      },
      { validators: passwordMatch }
    );

    this.subs.add(this.store.select(selectAuthLoading).subscribe((v) => (this.loading = v)));
    this.subs.add(this.store.select(selectAuthError).subscribe((e) => (this.error = e)));
    this.subs.add(
      this.store.select(selectIsAuthenticated).subscribe((auth) => {
        if (auth) {
          this.router.navigate(['/products']);
        }
      })
    );
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }
    const { confirmPassword, ...payload } = this.form.value;
    this.store.dispatch(register({ payload }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
