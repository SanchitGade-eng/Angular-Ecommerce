import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { login } from '../../../store/auth/auth.actions';
import { selectAuthError, selectAuthLoading, selectIsAuthenticated } from '../../../store/auth/auth.selectors';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  loading = false;
  error: string | null = null;
  private subs = new Subscription();

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.subs.add(
      this.store.select(selectAuthLoading).subscribe((v) => (this.loading = v))
    );
    this.subs.add(
      this.store.select(selectAuthError).subscribe((e) => (this.error = e))
    );
    this.subs.add(
      this.store.select(selectIsAuthenticated).subscribe((auth) => {
        if (auth) {
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/products';
          this.router.navigateByUrl(returnUrl);
        }
      })
    );
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }
    this.store.dispatch(login({ credentials: this.form.value }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
