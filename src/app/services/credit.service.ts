import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Credit } from '../models/credit';
import { ApiResponse } from '../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class CreditService {
  private apiUrl = 'http://localhost:8080/api/creditos';

  constructor(private http: HttpClient) { }

  createCredit(credit: Credit): Observable<ApiResponse<Credit>> {
    return this.http.post<ApiResponse<Credit>>(this.apiUrl+"/crear", credit);
  }

  getAllCredits(filters?: {
    nombreCliente?: string;
    cedula?: string;
    nombreComercial?: string;
    sortBy?: string;
  }): Observable<Credit[]> {
    let params = new HttpParams();

    if (filters) {
      if (filters.nombreCliente) {
        params = params.set('nombreCliente', filters.nombreCliente);
      }
      if (filters.cedula) {
        params = params.set('cedula', filters.cedula);
      }
      if (filters.nombreComercial) {
        params = params.set('nombreComercial', filters.nombreComercial);
      }
      if (filters.sortBy) {
        params = params.set('sortBy', filters.sortBy);
      }
    }

    return this.http.get<Credit[]>(this.apiUrl+"/todos", { params });
  }

  getCreditById(id: number): Observable<Credit> {
    return this.http.get<Credit>(`${this.apiUrl}/${id}`);
  }
}
