import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ThemesService {
  private apiUrl = 'http://localhost:3000/themes';

  constructor(private http: HttpClient) {}

  setTheme(themeName: string) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const options = {
      headers,
      withCredentials: true
    };
    return this.http.post(this.apiUrl, { theme: themeName }, options);
  }

  getAllThemes() {
    return this.http.get(this.apiUrl);
  }
}
