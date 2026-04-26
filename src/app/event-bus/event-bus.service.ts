import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { filter, map } from 'rxjs/operators';

export interface LoginPayload {
  username: string;
}

export interface LogoutPayload {
  username: string;
}

export interface NotificationPayload {
  message: string;
  level: 'info' | 'warning' | 'error';
}

export type AppEventType = 'LOGIN' | 'LOGOUT' | 'NOTIFICATION';

export interface AppEvent<T = unknown> {
  type: AppEventType;
  payload: T;
}

@Injectable({
  providedIn: 'root'
})
export class EventBusService {
  private eventSubject = new Subject<AppEvent>();

  emit<T>(type: AppEventType, payload: T): void {
    this.eventSubject.next({ type, payload });
  }

  on<T>(type: AppEventType) {
    return this.eventSubject.asObservable().pipe(
      filter(event => event.type === type),
      map(event => event.payload as T)
    );
  }
}