import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { forkJoin, map } from 'rxjs';
import { Observable } from 'rxjs';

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

  getMessagesOfTheme(themeId: string) {
    return this.http.get(this.apiUrl + '/of-theme/' + themeId);
  }

  getMessagesForAllThemes(themeIds: string[]) {
    const requests = themeIds.map(id =>
      this.getMessagesOfTheme(id).pipe(
        map((messages: any) => ({ themeId: id, messages }))
      )
    );
    return forkJoin(requests).pipe(
      map(results => {
        const result: Record<string, any[]> = {};
        for (const r of results) {
          result[r.themeId] = r.messages;
        }
        return result;
      })
    );
  }

  uploadImage(file: File, themeId: string): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('themeId', themeId);
    const headers = new HttpHeaders();
    const options = {
      headers,
      withCredentials: true
    };
    return this.http.patch('http://localhost:3000/images', formData, options);
  }
}
