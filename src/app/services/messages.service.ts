import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {
  private apiUrl = 'http://localhost:3000/messages';

  constructor(private http: HttpClient) {}

  createMessage(id: string, message: string) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const options = {
      headers,
      withCredentials: true
    };
    return this.http.post(this.apiUrl, { id, message }, options);
  }
}
