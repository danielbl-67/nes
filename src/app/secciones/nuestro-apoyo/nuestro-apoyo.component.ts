import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContactoServicio } from '../../nucleo/servicios/contacto.servicio';

@Component({
  selector: 'app-nuestro-apoyo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section id="nuestro-apoyo" class="seccion" aria-labelledby="titulo-apoyo">
      <div class="contenedor">
        <span class="etiqueta-seccion">Cómo acompañamos</span>
        <h2 id="titulo-apoyo" class="titulo-seccion">Nuestro apoyo</h2>
        <p class="subtitulo-seccion">
          Ponemos a tu alcance distintos espacios de cercanía, orientación y comunidad.
        </p>

        <div class="apoyo-grid">
          <article class="tarjeta-nes apoyo-card">
            <h3>1. Escucha y acompañamiento</h3>
            <p>
              Un espacio abierto para ponerte en contacto con NES, expresar tus inquietudes con tranquilidad y conocer las vías de acompañamiento disponibles.
            </p>
            <button type="button" class="btn-secundario" (click)="irAContacto()">
              Ir a contacto
            </button>
          </article>

          <article class="tarjeta-nes apoyo-card">
            <h3>2. Recursos de ayuda</h3>
            <p>
              Directorio informativo de asociaciones, teléfonos de atención gratuita y entidades especializadas en bienestar emocional y prevención.
            </p>
            <div class="recursos-lista" aria-label="Recursos oficiales de atención en España">
              <p class="recurso-dato"><strong>024</strong> — Línea de atención a la conducta suicida (España, 24h).</p>
              <p class="recurso-dato"><strong>717 003 717</strong> — Teléfono de la Esperanza.</p>
              <p class="recurso-dato"><strong>900 018 018</strong> — Teléfono contra el acoso escolar.</p>
            </div>
            <a routerLink="/" fragment="contacto" class="btn-secundario">
              Solicitar orientación
            </a>
          </article>

          <article class="tarjeta-nes apoyo-card">
            <h3>3. Mensajes de apoyo</h3>
            <p>
              Reflexiones y palabras creadas para acompañarte en días difíciles, recordar tu valor y fomentar la concienciación social.
            </p>
            <a routerLink="/" fragment="mensajes" class="btn-secundario">
              Leer mensajes
            </a>
          </article>

          <article class="tarjeta-nes apoyo-card">
            <h3>4. Citas y encuentros</h3>
            <p>
              Información actualizada sobre reuniones abiertas, jornadas de sensibilización y encuentros comunitarios organizados por NES.
            </p>
            <a routerLink="/" fragment="encuentros" class="btn-secundario">
              Consultar encuentros
            </a>
          </article>
        </div>

        <aside class="aviso-transparencia" role="note">
          <strong>Nota importante:</strong> NES es un proyecto social de acompañamiento comunitario y sensibilización. No constituye un servicio sanitario, médico ni de psicoterapia profesional. Si atraviesas una urgencia médica o psicológica, acude a los servicios sanitarios oficiales o llama al 112 / 024.
        </aside>
      </div>
    </section>
  `,
  styles: [`
    .apoyo-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .apoyo-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.25rem;

      h3 {
        font-size: 1.25rem;
      }

      p {
        color: var(--texto-secundario);
        font-size: 0.95rem;
      }
    }

    .recursos-lista {
      background-color: rgba(8, 9, 13, 0.55);
      border: 1px solid var(--borde-sutil);
      border-radius: 10px;
      padding: 0.9rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .recurso-dato {
      font-size: 0.85rem !important;
      color: var(--color-blanco-humo) !important;
    }

    .aviso-transparencia {
      margin-top: 2.25rem;
      padding: 1.15rem 1.5rem;
      border-radius: 12px;
      background-color: rgba(16, 29, 54, 0.55);
      border-left: 4px solid var(--color-azul-acero);
      font-size: 0.9rem;
      color: var(--texto-secundario);
    }
  `]
})
export class NuestroApoyoComponent {
  private readonly router = inject(Router);
  private readonly contactoServicio = inject(ContactoServicio);

  irAContacto(): void {
    this.contactoServicio.seleccionarMotivo('necesito-hablar');
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}