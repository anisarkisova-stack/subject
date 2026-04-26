import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import {
  EventBusService,
  LoginPayload,
  LogoutPayload,
  NotificationPayload
} from './event-bus.service';

interface LogEntry {
  type: string;
  text: string;
}

@Component({
  selector: 'app-event-bus',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-bus.html',
  styleUrls: ['./event-bus.css']
})
export class EventBus implements OnInit, OnDestroy {
  loginLog: LogEntry[] = [];
  logoutLog: LogEntry[] = [];
  notificationLog: LogEntry[] = [];

  usernameInput = '';
  notificationInput = '';
  notificationLevel: 'info' | 'warning' | 'error' = 'info';

  private subscriptions = new Subscription();

  constructor(private eventBus: EventBusService) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.eventBus.on<LoginPayload>('LOGIN').subscribe(payload => {
        this.loginLog.push({ type: 'LOGIN', text: `${payload.username} შევიდა სისტემაში` });
      })
    );

    this.subscriptions.add(
      this.eventBus.on<LogoutPayload>('LOGOUT').subscribe(payload => {
        this.logoutLog.push({ type: 'LOGOUT', text: `${payload.username} გამოვიდა სისტემიდან` });
      })
    );

    this.subscriptions.add(
      this.eventBus.on<NotificationPayload>('NOTIFICATION').subscribe(payload => {
        this.notificationLog.push({ type: payload.level, text: payload.message });
      })
    );
  }

  emitLogin(): void {
    if (!this.usernameInput.trim()) return;
    this.eventBus.emit<LoginPayload>('LOGIN', { username: this.usernameInput.trim() });
  }

  emitLogout(): void {
    if (!this.usernameInput.trim()) return;
    this.eventBus.emit<LogoutPayload>('LOGOUT', { username: this.usernameInput.trim() });
  }

  emitNotification(): void {
    if (!this.notificationInput.trim()) return;
    this.eventBus.emit<NotificationPayload>('NOTIFICATION', {
      message: this.notificationInput.trim(),
      level: this.notificationLevel
    });
    this.notificationInput = '';
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}