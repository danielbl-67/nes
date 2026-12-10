import { Injectable, signal } from '@angular/core';

export type EstadoConsentimientoCookies = 'pendiente' | 'necesarias' | 'todas';

@Injectable({ providedIn: 'root' })
export class CookiesServicio {
  private readonly claveConsentimiento = 'nes_consentimiento_cookies_v1';
  readonly estado = signal<EstadoConsentimientoCookies>(this.leerEstadoInicial());

  private leerEstadoInicial(): EstadoConsentimientoCookies {
    if (typeof window === 'undefined') return 'pendiente';
    const guardado = window.sessionStorage.getItem(this.claveConsentimiento);
    if (guardado === 'necesarias' || guardado === 'todas') {
      return guardado;
    }
    return 'pendiente';
  }

  aceptarSoloNecesarias(): void {
    this.guardarEstado('necesarias');
  }

  aceptarTodas(): void {
    this.guardarEstado('todas');
  }

  reabrirPreferencias(): void {
    this.estado.set('pendiente');
  }

  private guardarEstado(nuevoEstado: 'necesarias' | 'todas'): void {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(this.claveConsentimiento, nuevoEstado);
    }
    this.estado.set(nuevoEstado);
  }
}