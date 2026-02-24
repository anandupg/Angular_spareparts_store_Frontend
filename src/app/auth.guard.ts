import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './models/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const path = route.routeConfig?.path;

    if (authService.isLoggedIn()) {
        const role = authService.getUserRole();

        // If admin is logged in, block certain routes and redirect to /admin
        if (role === 'admin') {
            if (path === 'home' || path === '' || path === 'login' || path === 'register' || path === 'shop') {
                router.navigate(['/admin']);
                return false;
            }
            return true;
        }

        // If non-admin (staff) tries to access admin page
        if (path === 'admin' && role !== 'admin') {
            router.navigate(['/home']);
            return false;
        }

        return true;
    }

    // Not logged in: allow access to home, login, and register
    if (path === 'home' || path === '' || path === 'login' || path === 'register') {
        return true;
    }

    // For any other protected route (like admin), redirect to login
    router.navigate(['/login']);
    return false;
};
