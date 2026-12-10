import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ColaboradoresServicio } from '../../nucleo/servicios/colaboradores.servicio';
import { ContactoServicio } from '../../nucleo/servicios/contacto.servicio';

@Component({
  selector: 'app-colaboraciones',
  standalone: true,
  template: `
    <section id="colaboraciones" class="seccion" aria-labelledby="titulo-colaboraciones">
      <div class="contenedor">
        <span class="etiqueta-seccion">Alianzas y voluntariado</span>
        <h2 id="titulo-colaboraciones" class="titulo-seccion">Juntos podemos llegar más lejos</h2>
        <p class="subtitulo-seccion">
          NES crece gracias a la implicación de personas y entidades comprometidas con el bienestar social. Buscamos tejer redes reales de apoyo y sensibilización.
        </p>

        <div class="vias-grid">
          <div class="tarjeta-nes via-card">
            <h3>Empresas colaboradoras</h3>
            <p>Impulsa iniciativas sociales, patrocinios éticos o programas de responsabilidad social corporativa junto a NES.</p>
          </div>
          <div class="tarjeta-nes via-card">
            <h3>Asociaciones y fundaciones</h3>
            <p>Establece sinergias de derivación informativa, talleres conjuntos y redes de apoyo mutuo.</p>
          </div>
          <div class="tarjeta-nes via-card">
            <h3>Voluntarios</h3>
            <p>Aporta tu tiempo, escucha o conocimientos profesionales para acompañar y hacer crecer el proyecto.</p>
          </div>
          <div class="tarjeta-nes via-card">
            <h3>Organizaciones sociales</h3>
            <p>Colabora en campañas de concienciación en centros educativos, espacios juveniles y comunitarios.</p>
          </div>
        </div>

        <div class="colaboraciones-cta">
          <button type="button" class="btn-primario" (click)="iniciarColaboracion()">
            Quiero colaborar
          </button>
        </div>

        @if (colaboradoresServicio.colaboradores().length > 0) {
          <div class="entidades-bloque">
            <h3 class="entidades-titulo">Entidades que ya caminan con NES</h3>
            <div class="entidades-grid">
              @for (entidad of colaboradoresServicio.colaboradores(); track entidad.id) {
                <article class="tarjeta-nes entidad-card">
                  <img [src]="entidad.logoUrl" [alt]="'Logotipo de ' + entidad.nombre" class="entidad-logo" />
                  <h4>{{ entidad.nombre }}</h4>
                </article>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .vias-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 1024px) {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .via-card h3 {
      font-size: 1.12rem;
      margin-bottom: 0.65rem;
    }

    .via-card p {
      font-size: 0.92rem;
      color: var(--texto-secundario);
    }

    .colaboraciones-cta {
      margin-top: 2.5rem;
      display: flex;
      justify-content: center;
    }

    .entidades-bloque {
      margin-top: 4rem;
      padding-top: 3rem;
      border-top: 1px solid var(--borde-sutil);
    }

    .entidades-titulo {
      text-align: center;
      margin-bottom: 2rem;
    }

    .entidades-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }

    .entidad-card {
      text-align: center;
    }

    .entidad-logo {
      max-height: 64px;
      margin-bottom: 0.75rem;
      object-fit: contain;
    }
  `]
})
export class ColaboracionesComponent {
  readonly colaboradoresServicio = inject(ColaboradoresServicio);
  private readonly contactoServicio = inject(ContactoServicio);
  private readonly router = inject(Router);

  iniciarColaboracion(): void {
    this.contactoServicio.seleccionarMotivo('quiero-colaborar');
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}