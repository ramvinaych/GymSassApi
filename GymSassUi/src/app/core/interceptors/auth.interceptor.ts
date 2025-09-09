import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { AccountService } from 'src/app/services/account.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let authService = inject(AccountService);
  const token = authService.getToken();
  const router = inject(Router);

  if (token) {
    if (isTokenExpired(token)) {
      authService.logout(); // remove token from storage
      router.navigate(['authentication/login']);
      return next(req); // send without token or cancel request
    }

    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 1000; // exp is in seconds, convert to ms
    return Date.now() > expiry;
  } catch (e) {
    return true; // treat invalid token as expired
  }
}
