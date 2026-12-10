import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacidad',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion pagina-legal">
      <div class="contenedor legal-contenedor">
        <a routerLink="/" class="btn-secundario btn-volver">← Volver al inicio</a>
        <h1>Política de Privacidad</h1>
        <p class="fecha-act">Última actualización: pendiente de validación jurídica definitiva.</p>

        <div class="tarjeta-nes bloque-legal">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), se informa de los datos del responsable:
          </p>
          <ul>
            <li><strong>Denominación / Razón social:</strong> [PENDIENTE DE COMPLETAR: Nombre de la asociación o entidad titular de NES]</li>
            <li><strong>NIF / CIF:</strong> [PENDIENTE DE COMPLETAR]</li>
            <li><strong>Domicilio social:</strong> [PENDIENTE DE COMPLETAR]</li>
            <li><strong>Correo electrónico de contacto:</strong> [PENDIENTE DE COMPLETAR]</li>
          </ul>

          <h2>2. Finalidad y legitimación</h2>
          <p>
            Los datos facilitados voluntariamente a través del formulario de contacto (correo electrónico, nombre opcional y mensaje) se tratarán únicamente para atender tu consulta o solicitud de colaboración, sobre la base del consentimiento expreso de la persona interesada (art. 6.1.a RGPD).
          </p>

          <h2>3. Minimización y confidencialidad</h2>
          <p>
            NES aplica el principio de minimización de datos. No solicitamos historiales clínicos ni información médica. Los datos no se cederán a terceros salvo obligación legal.
          </p>

          <h2>4. Derechos de las personas interesadas</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad dirigiendo una solicitud al correo oficial del responsable una vez habilitado. Asimismo, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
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
export class PrivacidadComponent {}