import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { TokenResponse } from '../types';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  refreshToken(): Observable<TokenResponse> {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post<TokenResponse>('http://localhost:3000/refresh-token', { refreshToken }).pipe(
      tap((tokens) => this.saveTokens(tokens))
    );
  }

  saveTokens(tokens: TokenResponse): void {
    if (tokens.refreshToken && tokens.accessToken) {
      console.log('saveTokens', tokens.accessToken);
      console.log('saveTokens', tokens.refreshToken);
      localStorage.setItem('refreshToken', tokens.refreshToken);
      localStorage.setItem('accessToken', tokens.accessToken);
      console.log(JSON.parse(localStorage['refreshToken']));
      console.log(JSON.parse(localStorage['accessToken']));
    }
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.router.navigate(['/registration']);
  }
}
