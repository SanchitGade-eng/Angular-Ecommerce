import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { forgotPassword } from '../../../store/auth/auth.actions';
import { selectAuthError, selectAuthLoading } from '../../../store/auth/auth.selectors';

@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.component.html',
    styleUrls: ['./forgot-password.component.scss'],
    standalone: false
})
export class ForgotPasswordComponent implements OnInit, OnDestroy {
  email = '';
  loading = false;
  error: string | null = null;
  submitted = false;
  private subs = new Subscription();

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.subs.add(this.store.select(selectAuthLoading).subscribe((v) => (this.loading = v)));
    this.subs.add(this.store.select(selectAuthError).subscribe((e) => (this.error = e)));
  }

  submit(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.submitted = false;
    this.store.dispatch(forgotPassword({ email: this.email }));
    this.submitted = true;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
