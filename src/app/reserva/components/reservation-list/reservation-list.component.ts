import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject, of } from 'rxjs';
import { startWith, switchMap, catchError } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../../shared/services/toast.service';
import type { Reserva } from '../../models/reserva.model';

@Component({
  selector: 'app-reservation-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css',
})
export class ReservationListComponent {
  private readonly reservaService = inject(ReservaService);
  private readonly toast = inject(ToastService);
  private readonly refresh$ = new Subject<void>();

  readonly reservas$ = this.refresh$.pipe(
    startWith(undefined),
    switchMap(() =>
      this.reservaService.getAll().pipe(
        catchError((err: HttpErrorResponse) => {
          this.toast.showError(err?.error?.message ?? err?.message ?? 'Error al cargar las reservas.');
          return of<Reserva[]>([]);
        })
      )
    )
  );

  cancel(reserva: Reserva): void {
    this.reservaService.cancel(reserva.id).subscribe({
      next: () => this.refresh$.next(),
      error: (err) => console.error('Error cancelling reservation', err),
    });
  }
}
