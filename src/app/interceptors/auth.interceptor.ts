import { inject, Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { catchError, switchMap, BehaviorSubject, filter, throwError, take, retry } from 'rxjs';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth-service';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  authService = inject(AuthService);

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      retry(3),
      catchError((err, caught) => {
        if (err.status === 401 && !req.url.includes('/login') && !req.url.includes('/refresh-token')) {
          if (!this.authService.refreshToken()) {
            debugger
            this.authService.logout();
            return throwError(() => new Error('No refresh token'));
          }

          if (!isRefreshing) {
            isRefreshing = true;
            refreshTokenSubject.next(null);

            return this.authService.refreshToken().pipe(
              switchMap((tokens) => {
                isRefreshing = false;
                refreshTokenSubject.next(tokens.accessToken);
                return next.handle(addToken(req, tokens.accessToken));
              }),
              catchError((refreshErr) => {
                isRefreshing = false;
                this.authService.logout();
                return throwError(() => refreshErr);
              })
            );
          } else {
            return refreshTokenSubject.pipe(
              filter(token => token !== null),
              take(1),
              switchMap(token => next.handle(addToken(req, token!)))
            );
          }
        }
        return caught;
      })
    );
  }
}

function addToken(request: HttpRequest<unknown>, token: string) {
  return request.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
}
