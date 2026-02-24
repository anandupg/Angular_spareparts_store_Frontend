import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, AuthResponse, RegisterRequest } from './auth.model';
import { tap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8000/account';

    // Signal to track auth state for reactive UI updates
    currentUser = signal<any>(null);

    constructor(private http: HttpClient) {
        // Initialize state from localStorage if user exists
        const userData = localStorage.getItem('user');
        if (userData) {
            this.currentUser.set(JSON.parse(userData));
        }
    }

    login(data: any) {
        const loginPayload = {
            username: data.email,
            password: data.password
        };
        return this.http.post<any>(`${this.apiUrl}/login`, loginPayload).pipe(
            tap(response => {
                // If login successful, store user data
                if (response.user) {
                    localStorage.setItem('user', JSON.stringify(response.user));
                    this.currentUser.set(response.user);
                }
            })
        );
    }

    register(data: RegisterRequest) {
        return this.http.post<any>(`${this.apiUrl}/register`, data);
    }

    logout() {
        localStorage.removeItem('user');
        this.currentUser.set(null);
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem('user');
    }

    getUserRole(): string | null {
        return this.currentUser()?.role || null;
    }
}
