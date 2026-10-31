import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemesService {
  private apiUrl = 'http://localhost:3000/themes';
  private themesSubject = new BehaviorSubject<any[]>([]);

  constructor(private http: HttpClient) {}

  setTheme(themeName: string) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const options = {
      headers,
      withCredentials: true
    };
    return this.http.post(this.apiUrl, { theme: themeName }, options);
  }

  getAllThemes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getEnabledThemes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/enabled-themes');
  }

  loadThemes() {
    return this.getAllThemes().subscribe({
      next: (themes) => this.themesSubject.next(themes)
    });
  }

  getThemes(): Observable<any[]> {
    return this.themesSubject.asObservable();
  }
}
