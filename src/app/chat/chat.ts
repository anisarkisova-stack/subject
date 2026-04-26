import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatService, ChatMessage } from './chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class Chat implements OnInit, OnDestroy {
  messages: ChatMessage[] = [];
  user1Input = '';
  user2Input = '';

  private subscription!: Subscription;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.subscription = this.chatService.messages$.subscribe(msg => {
      this.messages.push(msg);
    });
  }

  sendFromUser1(): void {
    if (!this.user1Input.trim()) return;
    this.chatService.sendMessage('User1', this.user1Input.trim());
    this.user1Input = '';
  }

  sendFromUser2(): void {
    if (!this.user2Input.trim()) return;
    this.chatService.sendMessage('User2', this.user2Input.trim());
    this.user2Input = '';
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}