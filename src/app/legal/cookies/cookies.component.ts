import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookiesServicio } from '../../nucleo/servicios/cookies.servicio';

@Component({
  selector: 'app-cookies',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion pagina-legal">
      <div class="contenedor legal-contenedor">
        <a routerLink="/" class="btn-secundario btn-volver">← Volver al inicio</a>
        <h1>Política de Cookies</h1>
        <p class="fecha-act">Información sobre el uso de almacenamiento local y cookies.</p>

        <div class="tarjeta-nes bloque-legal">
          <h2>1. ¿Qué son las cookies?</h2>
          <p>
            Las cookies y tecnologías similares de almacenamiento en navegador permiten recordar preferencias técnicas básicas durante la navegación.
          </p>

          <h2>2. Cookies utilizadas en NES</h2>
          <p>
            Actualmente, la plataforma NES no utiliza cookies publicitarias ni de seguimiento comercial de terceros. Únicamente emplea almacenamiento de sesión estrictamente necesario para recordar tu elección en el aviso de privacidad.
          </p>

          <h2>3. Gestión del consentimiento</h2>
          <p>
            Puedes modificar o revocar tu preferencia en cualquier momento pulsando el siguiente botón:
          </p>
          <div>
            <button type="button" class="btn-primario" (click)="cookiesServicio.reabrirPreferencias()">
              Cambiar configuración de cookies
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .legal-contenedor { max-width: 860px; }
    .btn-volver { margin-bottom: 1.5rem; padding: 0.55rem 1rem; font-size: 0.85rem; }
    .fecha-act { color: var(--texto-tenue); font-size: 0.88rem; margin: 0.5rem 0 2rem; }
    .bloque-legal {
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      h2 { font-size: 1.25rem; margin-top: 0.75rem; }
      p { color: var(--texto-secundario); font-size: 0.95rem; }
    }
  `]
})
export class CookiesComponent {
  readonly cookiesServicio = inject(CookiesServicio);
}