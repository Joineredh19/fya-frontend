import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';

export const authInterceptorFn: HttpInterceptorFn = (req, next) => {

  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  const token = tokenStorage.getToken();

  console.log('🔑 Token obtenido:', token ? `${token.substring(0, 30)}...` : 'NULL');
  console.log('📦 Headers originales:', req.headers.keys());

  let clonedRequest = req;
  if (token) {
    clonedRequest = req.clone({
      setHeaders: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

  }

  // Manejar la petición
  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401 || error.status === 403) {
        console.error('Error de autenticación - Redirigiendo al login');
        tokenStorage.signOut();
        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};
