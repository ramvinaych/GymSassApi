import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from 'src/app/services/account.service';

export const authGuardGuard: CanActivateFn = (route, state) => {
    const authService = inject(AccountService);
  const router = inject(Router);

  const token = authService.getToken();
  if (token && !isTokenExpired(token)) {
    return true; // allow route
  }

  router.navigate(['authentication/login']);
  return false;
};

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 1000;
    return Date.now() > expiry;
  } catch {
    return true;
  }
  return true;
};
