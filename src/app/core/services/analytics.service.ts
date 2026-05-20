import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MockApiService } from './mock-api.service';

export interface AnalyticsData {
  revenue: { labels: string[]; data: number[] };
  orders: { labels: string[]; data: number[] };
  categories: { labels: string[]; data: number[] };
  inventoryAlerts: Array<{ sku: string; name: string; stock: number; threshold: number }>;
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  constructor(private mockApi: MockApiService) {}

  getDashboardData(): Observable<AnalyticsData> {
    return this.mockApi.getJson<AnalyticsData>('analytics.json');
  }
}
