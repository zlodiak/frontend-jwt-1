import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ThemesService {
  private apiUrl = 'http://localhost:3000/themes';

  constructor(private http: HttpClient) {}

  setTheme(themeName: string) {
    return this.http.post(this.apiUrl, { theme: themeName });
  }
}
