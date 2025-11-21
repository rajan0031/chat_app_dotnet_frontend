import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatService } from './chat-service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('client');

  messages: { user: string; text: string }[] = [];
  user = 'Rajan'; // hardcoded for now, can be dynamic
  message = '';
  userName: any;
  flag = 0;


  constructor(private chatService: ChatService) { }

  ngOnInit(): void {
    this.chatService.startConnection();

    this.chatService.addMessageListener((user, text) => {
      this.messages.push({ user, text });
    });
  }

  send(): void {
    if (this.message.trim()) {
      this.chatService.sendMessage(this.user, this.message);
      this.message = '';
    }
  }


  handleUserName() {
    if (this.userName && this.userName.trim()) {
      this.user = this.userName;   // assign entered username
      this.flag = 1;               // show chatroom
      console.log("The userName is ::", this.userName);
    }
  }

}
