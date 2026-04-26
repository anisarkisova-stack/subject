import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { DataService, User } from './data.service';

@Component({
  selector: 'app-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data.html',
  styleUrls: ['./data.css']
})
export class Data implements OnInit, OnDestroy {
  users: User[] | null = null;
  loading = false;
  error: string | null = null;

  private subscriptions = new Subscription();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.dataService.data$.subscribe(data => this.users = data)
    );
    this.subscriptions.add(
      this.dataService.loading$.subscribe(loading => this.loading = loading)
    );
    this.subscriptions.add(
      this.dataService.error$.subscribe(error => this.error = error)
    );
  }

  load(): void {
    this.dataService.loadUsers();
  }

  clearCache(): void {
    this.dataService.clearCache();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}