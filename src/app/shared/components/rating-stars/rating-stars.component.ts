import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-rating-stars',
    template: `
    <span class="stars">
      @for (s of stars; track s) {
        <mat-icon [class.filled]="s">star</mat-icon>
      }
      @if (count) {
        <span class="count">({{ count }})</span>
      }
    </span>
    `,
    styles: [`
    .stars { display: inline-flex; align-items: center; }
    mat-icon { font-size: 18px; width: 18px; height: 18px; color: #ccc; }
    mat-icon.filled { color: #ffc107; }
    .count { margin-left: 4px; font-size: 12px; color: #666; }
  `],
    standalone: false
})
export class RatingStarsComponent {
  @Input() rating = 0;
  @Input() count = 0;

  get stars(): boolean[] {
    return Array(5).fill(false).map((_, i) => i < Math.round(this.rating));
  }
}
