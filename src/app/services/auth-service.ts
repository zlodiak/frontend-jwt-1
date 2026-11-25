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
    return this.http.post<TokenResponse>('http://localhost:3000/refresh-token', { refreshToken }, { withCredentials: true }).pipe(
      tap((token) => this.saveaccessToken(token.accessToken))
    );
  }

  saveaccessToken(accessToken: string): void {
    if (accessToken.length) {
      localStorage.setItem('accessToken', accessToken);
    }
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    this.router.navigate(['/login']);
  }
}
