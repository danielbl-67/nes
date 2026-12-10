import { Component, inject, signal } from '@angular/core';
import { CitasServicio } from '../../nucleo/servicios/citas.servicio';
import { CitaEncuentro } from '../../nucleo/modelos/cita.modelo';

@Component({
  selector: 'app-encuentros',
  standalone: true,
  template: `
    <section id="encuentros" class="seccion" aria-labelledby="titulo-encuentros">
      <div class="contenedor">
        <span class="etiqueta-seccion">Comunidad presencial y online</span>
        <h2 id="titulo-encuentros" class="titulo-seccion">Citas y próximos encuentros</h2>
        <p class="subtitulo-seccion">
          Espacios de diálogo, actividades comunitarias y jornadas de sensibilización organizadas por NES.
        </p>

        @if (citasServicio.encuentros().length === 0) {
          <div class="tarjeta-nes estado-vacio" role="status">
            <div class="estado-vacio__icono" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <h3>Estamos preparando nuevos encuentros. Muy pronto tendrás noticias nuestras.</h3>
            <p>
              Cuando se confirmen las próximas fechas y ubicaciones, aparecerán publicadas directamente en este espacio.
            </p>
          </div>
        } @else {
          <div class="encuentros-grid">
            @for (evento of citasServicio.encuentros(); track evento.id) {
              <article class="tarjeta-nes evento-card">
                <div>
                  <span class="evento-card__fecha">{{ evento.fecha }} · {{ evento.hora }}</span>
                  <h3>{{ evento.nombre }}</h3>
                  <p class="evento-card__desc">{{ evento.descripcion }}</p>
                  <p class="evento-card__meta"><strong>Modalidad / Lugar:</strong> {{ evento.ubicacionOModalidad }}</p>
                </div>

                <button type="button" class="btn-primario" (click)="eventoDetalle.set(evento)">
                  Más información
                </button>
              </article>
            }
          </div>
        }

        @if (eventoDetalle(); as seleccionado) {
          <div class="tarjeta-nes detalle-evento" role="region" aria-label="Información de participación">
            <h4>Información de participación — {{ seleccionado.nombre }}</h4>
            <p>{{ seleccionado.informacionParticipacion }}</p>
            <button type="button" class="btn-secundario" (click)="eventoDetalle.set(null)">Cerrar</button>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .estado-vacio {
      text-align: center;
      padding: 3.5rem 2rem;
      max-width: 720px;
      margin: 0 auto;

      h3 {
        font-size: 1.3rem;
        margin-bottom: 0.75rem;
      }

      p {
        color: var(--texto-secundario);
        font-size: 0.95rem;
      }
    }

    .estado-vacio__icono {
      width: 56px;
      height: 56px;
      margin: 0 auto 1.25rem;
      border-radius: 14px;
      background-color: rgba(38, 63, 104, 0.45);
      border: 1px solid var(--borde-sutil);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .encuentros-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .evento-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.25rem;
    }

    .evento-card__fecha {
      display: inline-block;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--texto-secundario);
      margin-bottom: 0.5rem;
    }

    .evento-card__desc {
      margin: 0.75rem 0;
      color: var(--texto-secundario);
    }

    .evento-card__meta {
      font-size: 0.9rem;
    }

    .detalle-evento {
      margin-top: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
  `]
})
export class EncuentrosComponent {
  readonly citasServicio = inject(CitasServicio);
  readonly eventoDetalle = signal<CitaEncuentro | null>(null);
}