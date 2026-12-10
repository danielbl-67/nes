import { Component, inject } from '@angular/core';
import { MensajesServicio } from '../../nucleo/servicios/mensajes.servicio';

@Component({
  selector: 'app-mensajes',
  standalone: true,
  template: `
    <section id="mensajes" class="seccion seccion-oscura" aria-labelledby="titulo-mensajes">
      <div class="contenedor">
        <span class="etiqueta-seccion">Palabras que acompañan</span>
        <h2 id="titulo-mensajes" class="titulo-seccion">Mensajes que importan</h2>
        <p class="subtitulo-seccion">
          Pequeños recordatorios escritos desde el respeto y la empatía. Pulsa sobre cualquier tarjeta para ampliar su reflexión.
        </p>

        <div class="mensajes-grid">
          @for (item of mensajesServicio.mensajes(); track item.id) {
            <article class="tarjeta-nes mensaje-card">
              <blockquote class="mensaje-card__cita">
                «{{ item.fraseCorta }}»
              </blockquote>

              @if (mensajesServicio.mensajeSeleccionado()?.id === item.id) {
                <p class="mensaje-card__detalle">
                  {{ item.reflexionExtendida }}
                </p>
                <button
                  type="button"
                  class="btn-secundario btn-ampliar"
                  (click)="mensajesServicio.seleccionarMensaje(null)">
                  Contraer reflexión
                </button>
              } @else {
                <button
                  type="button"
                  class="btn-secundario btn-ampliar"
                  (click)="mensajesServicio.seleccionarMensaje(item)">
                  Ampliar mensaje
                </button>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .seccion-oscura {
      background-color: rgba(16, 29, 54, 0.22);
      border-top: 1px solid rgba(38, 63, 104, 0.2);
      border-bottom: 1px solid rgba(38, 63, 104, 0.2);
    }

    .mensajes-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 1024px) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .mensaje-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.25rem;
    }

    .mensaje-card__cita {
      font-family: var(--fuente-titulos);
      font-size: 1.22rem;
      font-weight: 600;
      line-height: 1.4;
      color: var(--color-blanco-humo);
    }

    .mensaje-card__detalle {
      font-size: 0.93rem;
      color: var(--texto-secundario);
      padding-top: 0.75rem;
      border-top: 1px solid var(--borde-sutil);
      animation: aparecer 0.25s ease-out;
    }

    @keyframes aparecer {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .btn-ampliar {
      align-self: flex-start;
      padding: 0.55rem 1rem;
      font-size: 0.85rem;
    }
  `]
})
export class MensajesComponent {
  readonly mensajesServicio = inject(MensajesServicio);
}