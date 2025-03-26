import {
    HttpErrorResponse,
    HttpEvent,
    HttpHandlerFn,
    HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'app/core/auth/auth.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { Observable, catchError, throwError } from 'rxjs';

/**
 * Auth Interceptor
 */
export const authInterceptor = (
    req: HttpRequest<unknown>,
    next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Excluir rutas públicas si es necesario
    const isPublicEndpoint = req.url.includes('/sign-in') || req.url.includes('/sign-up');

    // Clonar la solicitud
    let newReq = req;

    // Adjuntar token si aplica
    if (
        !isPublicEndpoint &&
        authService.accessToken &&
        !AuthUtils.isTokenExpired(authService.accessToken)
    ) {
        newReq = req.clone({
            headers: req.headers.set(
                'Authorization',
                `Bearer ${authService.accessToken}`
            ),
        });
    }

    // Continuar con la solicitud
    return next(newReq).pipe(
        catchError((error) => {
            if (error instanceof HttpErrorResponse && error.status === 401) {
                // Logout del usuario
                authService.signOut();

                // Redirigir a login con redirectURL
                const currentUrl = location.pathname + location.search;
                router.navigate(['/sign-in'], {
                    queryParams: { redirectURL: currentUrl },
                });
            }

            return throwError(() => error);
        })
    );
};
