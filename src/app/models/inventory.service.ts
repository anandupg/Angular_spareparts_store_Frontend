import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Part } from './inventory.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryService {
    private baseUrl = 'http://localhost:8000/inventory';

    constructor(private http: HttpClient) { }

    private get headers(): HttpHeaders {
        const token = localStorage.getItem('token');
        return new HttpHeaders({
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        });
    }

    //Categories
    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(`${this.baseUrl}/categories/`, { headers: this.headers });
    }

    createCategory(data: Partial<Category>): Observable<Category> {
        return this.http.post<Category>(`${this.baseUrl}/categories/`, data, { headers: this.headers });
    }

    updateCategory(id: string, data: Partial<Category>): Observable<Category> {
        return this.http.put<Category>(`${this.baseUrl}/categories/${id}/`, data, { headers: this.headers });
    }

    deleteCategory(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/categories/${id}/`, { headers: this.headers });
    }

    //Parts
    getParts(): Observable<Part[]> {
        return this.http.get<Part[]>(`${this.baseUrl}/parts/`, { headers: this.headers });
    }

    createPart(data: Partial<Part>): Observable<Part> {
        return this.http.post<Part>(`${this.baseUrl}/parts/`, data, { headers: this.headers });
    }

    updatePart(id: string, data: Partial<Part>): Observable<Part> {
        return this.http.put<Part>(`${this.baseUrl}/parts/${id}/`, data, { headers: this.headers });
    }

    deletePart(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/parts/${id}/`, { headers: this.headers });
    }
}
