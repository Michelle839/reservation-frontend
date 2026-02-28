import { Injectable, signal, computed } from '@angular/core';

export type ToastType = 'error' | 'success' | 'info';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly _message = signal<string | null>(null);
  private readonly _type = signal<ToastType>('info');
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;

  readonly message = this._message.asReadonly();
  readonly type = this._type.asReadonly();
  readonly isVisible = computed(() => this._message() !== null);

  showError(message: string): void {
    this._type.set('error');
    this._message.set(message);
    this.scheduleHide();
  }

  showSuccess(message: string): void {
    this._type.set('success');
    this._message.set(message);
    this.scheduleHide();
  }

  hide(): void {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
    this._message.set(null);
  }

  private scheduleHide(): void {
    if (this.hideTimeout) clearTimeout(this.hideTimeout);
    this.hideTimeout = setTimeout(() => this.hide(), 5000);
  }
}
