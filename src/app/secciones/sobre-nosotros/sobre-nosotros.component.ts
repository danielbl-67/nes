import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre-nosotros',
  standalone: true,
  template: `
    <section id="sobre-nosotros" class="seccion" aria-labelledby="titulo-sobre-nosotros">
      <div class="contenedor">
        <span class="etiqueta-seccion">Sobre nosotros</span>
        <h2 id="titulo-sobre-nosotros" class="titulo-seccion">¿Qué es NES?</h2>
        <p class="subtitulo-seccion">
          NES es un proyecto social sin ánimo de lucro nacido para acompañar, dar voz y acompañar de cerca a quienes atraviesan etapas de depresión, bullying, acoso escolar, rechazo social, soledad, problemas emocionales o inseguridad. Creemos firmemente que nadie debe sentirse culpable por lo que está viviendo.
        </p>

        <div class="pilares-grid">
          <article class="tarjeta-nes pilar-card">
            <div class="pilar-card__icono" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2.5 21.5l4.5-.838A9.955 9.955 0 0 0 12 22z"/>
              </svg>
            </div>
            <h3>Escuchar sin juzgar</h3>
            <p>
              Ofrecemos un espacio sereno y confidencial donde cada historia tiene cabida, libre de prejuicios, etiquetas o reproches.
            </p>
          </article>

          <article class="tarjeta-nes pilar-card">
            <div class="pilar-card__icono" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3>Acompañar sin señalar</h3>
            <p>
              Caminamos al lado de cada persona respetando sus tiempos, construyendo redes humanas basadas en la cercanía real.
            </p>
          </article>

          <article class="tarjeta-nes pilar-card">
            <div class="pilar-card__icono" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <h3>Recordar que nadie está solo</h3>
            <p>
              Visibilizamos realidades silenciosas para demostrar que existe una comunidad dispuesta a sostener y comprender.
            </p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .pilares-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .pilar-card__icono {
      width: 52px;
      height: 52px;
      border-radius: 12px;
      background-color: rgba(38, 63, 104, 0.45);
      border: 1px solid var(--borde-sutil);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.25rem;
      color: var(--color-blanco-humo);
    }

    .pilar-card h3 {
      font-size: 1.25rem;
      margin-bottom: 0.75rem;
    }

    .pilar-card p {
      color: var(--texto-secundario);
      font-size: 0.95rem;
    }
  `]
})
export class SobreNosotrosComponent {}