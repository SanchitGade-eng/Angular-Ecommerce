import { Directive, Input, TemplateRef, ViewContainerRef, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { selectCurrentUser } from '../../store/auth/auth.selectors';

@Directive({
    selector: '[appPermission]',
    standalone: false
})
export class PermissionDirective implements OnInit, OnDestroy {
  @Input() appPermission: string[] = [];
  private sub?: Subscription;

  constructor(
    private templateRef: TemplateRef<unknown>,
    private vcr: ViewContainerRef,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.sub = this.store.select(selectCurrentUser).subscribe((user) => {
      this.vcr.clear();
      if (user && this.appPermission.includes(user.role)) {
        this.vcr.createEmbeddedView(this.templateRef);
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
