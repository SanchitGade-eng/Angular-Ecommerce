import { Component, OnDestroy, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { Subscription } from 'rxjs';
import { AnalyticsData, AnalyticsService } from '../../../core/services/analytics.service';

@Component({
    selector: 'app-analytics',
    templateUrl: './analytics.component.html',
    styleUrls: ['./analytics.component.scss'],
    standalone: false
})
export class AnalyticsComponent implements OnInit, OnDestroy {
  revenueChart: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  ordersChart: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  categoryChart: ChartConfiguration<'doughnut'>['data'] = { labels: [], datasets: [] };

  revenueOptions: ChartConfiguration<'line'>['options'] = { responsive: true, plugins: { legend: { display: false } } };
  ordersOptions: ChartConfiguration<'bar'>['options'] = { responsive: true, plugins: { legend: { display: false } } };
  categoryOptions: ChartConfiguration<'doughnut'>['options'] = { responsive: true };

  loading = true;
  private subs = new Subscription();

  constructor(private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.subs.add(
      this.analytics.getDashboardData().subscribe((data: AnalyticsData) => {
        this.loading = false;
        this.revenueChart = {
          labels: data.revenue.labels,
          datasets: [{ data: data.revenue.data, label: 'Revenue', borderColor: '#3f51b5', backgroundColor: 'rgba(63,81,181,0.1)', fill: true, tension: 0.3 }]
        };
        this.ordersChart = {
          labels: data.orders.labels,
          datasets: [{ data: data.orders.data, label: 'Orders', backgroundColor: '#ff4081' }]
        };
        this.categoryChart = {
          labels: data.categories.labels,
          datasets: [{ data: data.categories.data, backgroundColor: ['#3f51b5', '#ff4081', '#4caf50', '#ff9800', '#9c27b0'] }]
        };
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
