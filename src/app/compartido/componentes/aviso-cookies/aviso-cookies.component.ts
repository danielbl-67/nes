import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookiesServicio } from '../../../nucleo/servicios/cookies.servicio';

@Component({
  selector: 'app-aviso-cookies',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (cookiesServicio.estado() === 'pendiente') {
      <aside class="banner-cookies" role="region" aria-label="Configuración y consentimiento de cookies">
        <div class="contenedor banner-cookies__contenido">
          <p class="banner-cookies__texto">
            En <strong>NES</strong> respetamos tu privacidad. Utilizamos únicamente cookies técnicas esenciales para el funcionamiento seguro de la plataforma. Puedes consultar los detalles en nuestra
            <a routerLink="/cookies" class="enlace-subrayado">Política de Cookies</a>.
          </p>
          <div class="banner-cookies__botones">
            <button type="button" class="btn-secundario btn-cookie" (click)="cookiesServicio.aceptarSoloNecesarias()">
              Solo esenciales
            </button>
            <button type="button" class="btn-primario btn-cookie" (click)="cookiesServicio.aceptarTodas()">
              Aceptar
            </button>
          </div>
        </div>
      </aside>
    }
  `,
  styles: [`
    .banner-cookies {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1100;
      background-color: rgba(16, 29, 54, 0.97);
      border-top: 1px solid var(--borde-hover);
      padding: 1.15rem 0;
      backdrop-filter: blur(12px);
    }

    .banner-cookies__contenido {
      display: flex;
      flex-direction: column;
      gap: 1rem;

      @media (min-width: 768px) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
    }

    .banner-cookies__texto {
      font-size: 0.88rem;
      color: var(--texto-secundario);
      max-width: 780px;
    }

    .enlace-subrayado {
      text-decoration: underline;
      color: var(--color-blanco-humo);
    }

    .banner-cookies__botones {
      display: flex;
      gap: 0.75rem;
      flex-shrink: 0;
    }

    .btn-cookie {
      padding: 0.55rem 1.15rem;
      font-size: 0.85rem;
    }
  `]
})
export class AvisoCookiesComponent {
  readonly cookiesServicio = inject(CookiesServicio);
}