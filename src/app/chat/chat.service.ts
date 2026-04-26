import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ChatMessage {
  user: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messageSubject = new Subject<ChatMessage>();

  messages$ = this.messageSubject.asObservable();

  sendMessage(user: string, message: string): void {
    this.messageSubject.next({ user, message });
  }
}