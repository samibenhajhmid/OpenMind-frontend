import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  response: string;
  model: string;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/chat';

  sendMessage(message: string): Observable<ChatResponse> {
    const request: ChatRequest = { message };

    return this.http.post<ChatResponse>(this.apiUrl, request);
  }
}
