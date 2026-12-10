import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ContactoServicio } from '../../../nucleo/servicios/contacto.servicio';

@Component({
  selector: 'app-contacto-flotante',
  standalone: true,
  template: `
    <div class="flotante-contenedor" aria-label="Acceso rápido de apoyo y contacto">
      @if (panelAbierto()) {
        <div class="flotante-panel" role="dialog" aria-label="Opciones rápidas de contacto NES">
          <div class="flotante-panel__cabecera">
            <strong>¿Necesitas hablar?</strong>
            <button type="button" class="btn-cerrar" aria-label="Cerrar panel" (click)="panelAbierto.set(false)">
              ✕
            </button>
          </div>
          <p class="flotante-panel__texto">
            No estás solo. Estamos aquí para escucharte sin juzgar.
          </p>
          <div class="flotante-panel__acciones">
            <button type="button" class="btn-primario btn-sm" (click)="irAContacto('necesito-hablar')">
              Escribir a NES ahora
            </button>
            <button type="button" class="btn-secundario btn-sm" (click)="irARecursos()">
              Ver recursos de ayuda
            </button>
            @if (contactoServicio.configuracionExterna.numeroWhatsappOficial) {
              <a
                [href]="'https://wa.me/' + contactoServicio.configuracionExterna.numeroWhatsappOficial"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secundario btn-sm">
                Contactar por WhatsApp
              </a>
            }
          </div>
        </div>
      }

      <button
        type="button"
        class="btn-flotante"
        [attr.aria-expanded]="panelAbierto()"
        aria-label="Abrir acceso rápido de contacto y apoyo"
        (click)="panelAbierto.update(v => !v)">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span class="btn-flotante__texto">Te escuchamos</span>
      </button>
    </div>
  `,
  styles: [`
    .flotante-contenedor {
      position: fixed;
      right: 1.25rem;
      bottom: 1.25rem;
      z-index: 950;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.75rem;
    }

    .btn-flotante {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      background-color: var(--color-azul-acero);
      color: var(--color-blanco-humo);
      border: 1px solid rgba(242, 243, 245, 0.25);
      border-radius: 999px;
      padding: 0.85rem 1.25rem;
      font-weight: 600;
      font-size: 0.9rem;
      box-shadow: 0 10px 28px rgba(8, 9, 13, 0.85);
      cursor: pointer;
      transition: var(--transicion-suave);

      &:hover {
        background-color: #315186;
        transform: translateY(-2px);
      }
    }

    .flotante-panel {
      width: min(320px, calc(100vw - 2.5rem));
      background-color: var(--color-azul-noche);
      border: 1px solid var(--borde-hover);
      border-radius: 14px;
      padding: 1.25rem;
      box-shadow: 0 16px 40px rgba(8, 9, 13, 0.9);
    }

    .flotante-panel__cabecera {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .btn-cerrar {
      background: transparent;
      border: none;
      color: var(--texto-secundario);
      cursor: pointer;
      padding: 0.25rem;
      font-size: 1rem;
    }

    .flotante-panel__texto {
      font-size: 0.88rem;
      color: var(--texto-secundario);
      margin-bottom: 1rem;
    }

    .flotante-panel__acciones {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .btn-sm {
      padding: 0.65rem 1rem;
      font-size: 0.85rem;
      width: 100%;
    }
  `]
})
export class ContactoFlotanteComponent {
  readonly contactoServicio = inject(ContactoServicio);
  private readonly router = inject(Router);
  readonly panelAbierto = signal(false);

  irAContacto(motivo: 'necesito-hablar'): void {
    this.contactoServicio.seleccionarMotivo(motivo);
    this.panelAbierto.set(false);
    this.router.navigate(['/'], { fragment: 'contacto' });
  }

  irARecursos(): void {
    this.panelAbierto.set(false);
    this.router.navigate(['/'], { fragment: 'nuestro-apoyo' });
  }
}