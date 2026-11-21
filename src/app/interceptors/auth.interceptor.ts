import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err) => {
      if (err.status === 401) {
        const refreshToken = localStorage.getItem('refreshToken');
        const accessToken = localStorage.getItem('accessToken');
        console.log('401 Unauthorized detected');
        console.log('refreshToken:', refreshToken);
        console.log('accessToken:', accessToken);
      }
      throw err;
    })
  );
};
