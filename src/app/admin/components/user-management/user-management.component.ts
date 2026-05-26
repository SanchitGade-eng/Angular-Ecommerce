import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { User } from '../../../models';
import { MockApiService } from '../../../core/services/mock-api.service';

interface StoredUser extends User {
  password?: string;
}

@Component({
    selector: 'app-user-management',
    templateUrl: './user-management.component.html',
    styleUrls: ['./user-management.component.scss'],
    standalone: false
})
export class UserManagementComponent implements OnInit, OnDestroy {
  displayedColumns = ['email', 'name', 'role', 'createdAt'];
  dataSource = new MatTableDataSource<StoredUser>([]);
  private subs = new Subscription();

  constructor(private mockApi: MockApiService) {}

  ngOnInit(): void {
    this.subs.add(
      this.mockApi.getJson<StoredUser[]>('users.json').subscribe((users) => {
        this.dataSource.data = users.map((u) => ({
          ...u,
          createdAt: moment(u.createdAt).format('MMM D, YYYY')
        })) as StoredUser[];
      })
    );
  }

  formatName(user: User): string {
    return user.firstName + ' ' + user.lastName;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
