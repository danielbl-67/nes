import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookiesServicio } from '../../../nucleo/servicios/cookies.servicio';

@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="pie">
      <div class="contenedor pie__grid">
        <div class="pie__marca">
          <div class="pie__logo-fila">
            <img src="/images/logoNESB.webp" alt="Logo NES" class="logo-nes" width="48" height="48" />
            <span class="pie__titulo">NES</span>
          </div>
          <p class="pie__eslogan">No estás solo. Nunca lo has estado.</p>
          <p class="pie__sub">Un proyecto. Una comunidad. Un mismo propósito.</p>
        </div>

        <div class="pie__columna">
          <h3 class="pie__subtitulo">Navegación</h3>
          <ul class="pie__lista">
            <li><a routerLink="/" fragment="inicio">Inicio</a></li>
            <li><a routerLink="/" fragment="sobre-nosotros">Sobre nosotros</a></li>
            <li><a routerLink="/" fragment="nuestro-apoyo">Nuestro apoyo</a></li>
            <li><a routerLink="/" fragment="mensajes">Mensajes</a></li>
            <li><a routerLink="/" fragment="encuentros">Encuentros</a></li>
            <li><a routerLink="/" fragment="nes-clothing">NES Clothing</a></li>
          </ul>
        </div>

        <div class="pie__columna">
          <h3 class="pie__subtitulo">Participa</h3>
          <ul class="pie__lista">
            <li><a routerLink="/" fragment="colaboraciones">Colaboraciones</a></li>
            <li><a routerLink="/" fragment="contacto">Formulario de contacto</a></li>
          </ul>
          <p class="pie__nota-canal">
            Canales oficiales y redes sociales: pendientes de publicación oficial.
          </p>
        </div>

        <div class="pie__columna">
          <h3 class="pie__subtitulo">Información Legal</h3>
          <ul class="pie__lista">
            <li><a routerLink="/privacidad">Política de privacidad</a></li>
            <li><a routerLink="/terminos">Términos, condiciones y aviso legal</a></li>
            <li><a routerLink="/cookies">Política de cookies</a></li>
            <li>
              <button type="button" class="btn-enlace-legal" (click)="cookiesServicio.reabrirPreferencias()">
                Configurar cookies
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="contenedor pie__inferior">
        <p>© {{ anioActual }} NES — Plataforma social sin ánimo de lucro. Todos los derechos reservados.</p>
        <p class="pie__aviso-no-sanitario">
          NES es una iniciativa de acompañamiento comunitario y no sustituye la atención médica o psicológica profesional.
        </p>
      </div>
    </footer>
  `,
  styles: [`
    .pie {
      background-color: var(--color-negro-profundo);
      border-top: 1px solid var(--borde-sutil);
      padding: 4.5rem 0 2.5rem;
    }

    .pie__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2.5rem;
      padding-bottom: 3rem;
      border-bottom: 1px solid rgba(38, 63, 104, 0.25);

      @media (min-width: 768px) {
        grid-template-columns: 1.5fr 1fr 1fr 1fr;
      }
    }

    .pie__logo-fila {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .pie__titulo {
      font-family: var(--fuente-titulos);
      font-weight: 800;
      font-size: 1.4rem;
      letter-spacing: 0.08em;
    }

    .pie__eslogan {
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: 0.4rem;
    }

    .pie__sub {
      font-size: 0.88rem;
      color: var(--texto-tenue);
    }

    .pie__subtitulo {
      font-size: 0.92rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 1rem;
      color: var(--color-blanco-humo);
    }

    .pie__lista {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;

      a {
        font-size: 0.9rem;
        color: var(--texto-secundario);
        transition: var(--transicion-suave);

        &:hover {
          color: var(--color-blanco-humo);
        }
      }
    }

    .btn-enlace-legal {
      background: none;
      border: none;
      padding: 0;
      font-size: 0.9rem;
      color: var(--texto-secundario);
      cursor: pointer;
      text-align: left;

      &:hover {
        color: var(--color-blanco-humo);
        text-decoration: underline;
      }
    }

    .pie__nota-canal {
      margin-top: 1rem;
      font-size: 0.8rem;
      color: var(--texto-tenue);
      line-height: 1.45;
    }

    .pie__inferior {
      padding-top: 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.82rem;
      color: var(--texto-tenue);

      @media (min-width: 768px) {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }
  `]
})
export class PiePaginaComponent {
  readonly cookiesServicio = inject(CookiesServicio);
  readonly anioActual = new Date().getFullYear();
}