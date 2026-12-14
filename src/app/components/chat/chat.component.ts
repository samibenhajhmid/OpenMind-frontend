import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent {
  private readonly chatService = inject(ChatService);

  messages: Message[] = [];
  userMessage = '';
  loading = false;

  sendMessage(): void {
    const message = this.userMessage.trim();

    if (!message || this.loading) {
      return;
    }

    this.messages.push({
      role: 'user',
      content: message,
    });

    this.userMessage = '';
    this.loading = true;

    this.chatService.sendMessage(message).subscribe({
      next: (result) => {
        this.messages.push({
          role: 'assistant',
          content: result.response,
        });

        this.loading = false;
      },

      error: (error) => {
        console.error('Erreur OpenMind:', error);

        this.messages.push({
          role: 'assistant',
          content: error.error?.error ?? 'Impossible de contacter le serveur IA.',
        });

        this.loading = false;
      },
    });
  }
}
