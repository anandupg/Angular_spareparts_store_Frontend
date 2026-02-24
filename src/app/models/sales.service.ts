import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sale } from './inventory.model';

@Injectable({
    providedIn: 'root'
})
export class SalesService {
    private baseUrl = 'http://localhost:8000/sales';
    private accountUrl = 'http://localhost:8000/account';

    constructor(private http: HttpClient) { }

    private get headers(): HttpHeaders {
        const token = localStorage.getItem('token');
        return new HttpHeaders({
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        });
    }

    getSales(): Observable<Sale[]> {
        return this.http.get<Sale[]>(`${this.baseUrl}/`, { headers: this.headers });
    }

    createSale(partId: string, userId: string, quantity: number): Observable<Sale> {
        return this.http.post<Sale>(
            `${this.baseUrl}/`,
            { part: partId, user: userId, quantity },
            { headers: this.headers }
        );
    }

    getSaleStats(): Observable<{ total_sales: number; total_revenue: number }> {
        return this.http.get<{ total_sales: number; total_revenue: number }>(
            `${this.baseUrl}/stats/`,
            { headers: this.headers }
        );
    }

    getUserStats(): Observable<{ total_users: number }> {
        return this.http.get<{ total_users: number }>(
            `${this.accountUrl}/stats/`,
            { headers: this.headers }
        );
    }

    deleteSale(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}/`, { headers: this.headers });
    }
}
