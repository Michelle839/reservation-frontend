import {
  Component,
  inject,
  ChangeDetectionStrategy,
  signal,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../../shared/services/toast.service';
import type { CreateReservaDto } from '../../models/reserva.model';

export const SERVICIOS = [
  'Corte de cabello',
  'Manicura',
  'Pedicura',
  'Masaje',
  'Tratamiento facial',
  'Depilación',
  'Coloración',
  'Peinado',
] as const;

@Component({
  selector: 'app-reservation-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css',
})
export class ReservationFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly servicios = SERVICIOS;
  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    customerName: ['', Validators.required],
    date: ['', Validators.required],
    time: ['', Validators.required],
    service: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const value = this.form.getRawValue() as CreateReservaDto;
    this.reservaService.create(value).subscribe({
      next: () => {
        this.submitting.set(false);
        this.form.reset();
        this.router.navigate(['/reservations']);
      },
      error: (err) => {
        this.submitting.set(false);
        const message =
          err?.error?.message ?? err?.message ?? 'Error al guardar la reserva.';
        this.toast.showError(message);
      },
    });
  }
}
