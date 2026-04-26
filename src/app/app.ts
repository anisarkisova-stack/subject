import { Component } from '@angular/core';
import { Chat } from './chat/chat';
import { Products } from './products/products';
import { Data } from './data/data';
import { EventBus } from './event-bus/event-bus';

@Component({
  selector: 'app-root',
  imports: [Chat, Products,Data, EventBus],
  templateUrl:'./app.html',
  styleUrls: ['./app.css']
})
export class App {}