import { Injectable, Injector } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { catchError, switchMap, BehaviorSubject, filter, throwError } from 'rxjs';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth-service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private refreshing$ = new BehaviorSubject<boolean>(false);

  constructor(private injector: Injector) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((err) => {
        if (err.status === 401) {
          const refreshToken = localStorage.getItem('refreshToken');
          console.log('-------------------401:', refreshToken);

          if (refreshToken) {
            // Если refresh уже идёт — ждём
            if (this.refreshing$.getValue()) {
              return this.refreshing$.pipe(
                filter((val) => val === false),
                switchMap(() => next.handle(req))
              );
            }

            this.refreshing$.next(true);
            const authService = this.injector.get(AuthService);

            return authService.refreshToken().pipe(
              switchMap(() => {
                this.refreshing$.next(false);
                return next.handle(req);
              }),
              catchError(() => {
                this.refreshing$.next(false);
                authService.logout();
                return throwError(() => err);
              })
            );
          }
        }
        throw err;
      })
    );
  }
}
