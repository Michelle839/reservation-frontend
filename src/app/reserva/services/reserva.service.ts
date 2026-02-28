import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Reserva, CreateReservaDto } from '../models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/reservas`;

  getAll(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(this.baseUrl);
  }

  create(reserva: CreateReservaDto): Observable<Reserva> {
    return this.http.post<Reserva>(this.baseUrl, reserva);
  }

  cancel(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
