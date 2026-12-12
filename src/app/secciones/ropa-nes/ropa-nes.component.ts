import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ContactoServicio } from '../../nucleo/servicios/contacto.servicio';
@Component({
  selector: 'app-ropa-nes',
  standalone: true,
  template: `
    <section id="nes-clothing" class="seccion seccion-ropa" aria-labelledby="titulo-ropa">
      <div class="contenedor ropa-layout">
        <div class="ropa-info">
          <span class="insignia-proximamente">PRÓXIMAMENTE</span>
          <h2 id="titulo-ropa" class="titulo-seccion">NES Clothing</h2>
          <p class="ropa-lema">«VISTE UNA IDEA. TRANSMITE UN MENSAJE».</p>
          <p class="ropa-descripcion">
            No es solamente ropa. Es una forma de representar lo que somos, transmitir nuestros valores y dar visibilidad a un mensaje que importa.
          </p>
          <p class="ropa-detalle">
            Una línea de estética urbana, minimalista y de inspiración streetwear con sudaderas, camisetas y prendas exclusivas diseñadas bajo la identidad visual de NES.
          </p>

          <button type="button" class="btn-secundario" (click)="consultarNovedades()">
            Recibir novedades del lanzamiento
          </button>
        </div>

        <div class="ropa-escaparate" aria-label="Vista previa conceptual de la colección NES Clothing">
          <div class="tarjeta-nes prenda-preview">
            <div class="prenda-preview__cabecera">
              <span>COLECCIÓN 01 · EDICIÓN FUNDACIONAL</span>
              <span>PRÓXIMAMENTE</span>
            </div>
            <div class="prenda-preview__cuerpo">
              <img src="/images/logoNESB.webp" alt="Sello NES Clothing" class="logo-nes prenda-logo" width="64" height="64" />
              <p class="prenda-frase">NO ESTÁS SOLO.</p>
              <span class="prenda-sub">Sudaderas · Camisetas · Prendas exclusivas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .seccion-ropa {
      background: linear-gradient(180deg, var(--color-negro-profundo) 0%, rgba(16, 29, 54, 0.6) 50%, var(--color-negro-profundo) 100%);
      border-top: 1px solid var(--borde-sutil);
      border-bottom: 1px solid var(--borde-sutil);
    }

    .ropa-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2.5rem;
      align-items: center;

      @media (min-width: 900px) {
        grid-template-columns: 1.15fr 0.85fr;
      }
    }

    .insignia-proximamente {
      display: inline-block;
      background-color: var(--color-azul-acero);
      color: var(--color-blanco-humo);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      padding: 0.4rem 1rem;
      border-radius: 6px;
      margin-bottom: 1rem;
      border: 1px solid rgba(242, 243, 245, 0.25);
    }

    .ropa-lema {
      font-family: var(--fuente-titulos);
      font-size: 1.2rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin-bottom: 1.15rem;
    }

    .ropa-descripcion {
      font-size: 1.05rem;
      color: var(--color-blanco-humo);
      margin-bottom: 1rem;
    }

    .ropa-detalle {
      font-size: 0.95rem;
      color: var(--texto-secundario);
      margin-bottom: 2rem;
    }

    .prenda-preview {
      background: linear-gradient(145deg, var(--color-negro-profundo) 0%, var(--color-azul-noche) 100%);
      min-height: 300px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .prenda-preview__cabecera {
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      color: var(--texto-tenue);
      border-bottom: 1px solid var(--borde-sutil);
      padding-bottom: 0.75rem;
    }

    .prenda-preview__cuerpo {
      text-align: center;
      padding: 2.5rem 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.9rem;
    }

    .prenda-frase {
      font-family: var(--fuente-titulos);
      font-weight: 800;
      font-size: 1.35rem;
      letter-spacing: 0.14em;
    }

    .prenda-sub {
      font-size: 0.85rem;
      color: var(--texto-secundario);
    }
  `]
})
export class RopaNesComponent {
  private readonly router = inject(Router);
  private readonly contactoServicio = inject(ContactoServicio);

  consultarNovedades(): void {
    this.contactoServicio.seleccionarMotivo('informacion-general');
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}