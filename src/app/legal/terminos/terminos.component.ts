import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terminos',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion pagina-legal">
      <div class="contenedor legal-contenedor">
        <a routerLink="/" class="btn-secundario btn-volver">← Volver al inicio</a>
        <h1>Términos, Condiciones y Aviso Legal</h1>
        <p class="fecha-act">En cumplimiento de la Ley 34/2002 (LSSI-CE).</p>

        <div class="tarjeta-nes bloque-legal">
          <h2>1. Datos identificativos del titular</h2>
          <ul>
            <li><strong>Proyecto:</strong> NES — Plataforma social sin ánimo de lucro.</li>
            <li><strong>Titular / Entidad gestora:</strong> [PENDIENTE DE COMPLETAR]</li>
            <li><strong>NIF / CIF:</strong> [PENDIENTE DE COMPLETAR]</li>
            <li><strong>Domicilio:</strong> [PENDIENTE DE COMPLETAR]</li>
            <li><strong>Datos registrales:</strong> [PENDIENTE DE COMPLETAR: Registro de Asociaciones / Fundaciones]</li>
          </ul>

          <h2>2. Objeto y naturaleza del servicio</h2>
          <p>
            El presente sitio web tiene por objeto informar sobre la iniciativa social NES, difundir mensajes de concienciación y facilitar un canal de contacto comunitario. NES no presta asistencia médica, psiquiátrica ni psicológica profesional.
          </p>

          <h2>3. Propiedad intelectual</h2>
          <p>
            El nombre NES, su logotipo oficial, textos y diseños están protegidos por la normativa vigente sobre propiedad intelectual e industrial. Queda prohibida su reproducción o alteración sin autorización expresa.
          </p>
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
      p, li { color: var(--texto-secundario); font-size: 0.95rem; }
      ul { padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.45rem; }
    }
  `]
})
export class TerminosComponent {}