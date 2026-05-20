import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  constructor(private http: HttpClient) {}

  getJson<T>(path: string): Observable<T> {
    return this.http.get<T>(`assets/data/${path}`).pipe(delay(environment.mockDelay));
  }

  simulate<T>(data: T, customDelay?: number): Observable<T> {
    return of(data).pipe(delay(customDelay ?? environment.mockDelay));
  }
}
