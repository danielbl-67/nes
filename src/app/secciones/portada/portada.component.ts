import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContactoServicio } from '../../nucleo/servicios/contacto.servicio';

@Component({
  selector: 'app-portada',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section id="inicio" class="portada" aria-labelledby="titulo-principal-nes">
      <div class="portada__fondo-radial" aria-hidden="true"></div>
      <div class="contenedor portada__contenido">
        <div class="portada__logo-envoltorio">
          <img
            src="/images/logoNESB.webp"
            alt="Emblema oficial de NES"
            class="logo-nes portada__logo"
            width="112"
            height="112" />
        </div>

        <p class="portada__frase-secundaria">Un proyecto creado por y para las personas</p>

        <h1 id="titulo-principal-nes" class="portada__titulo">
          NO ESTÁS SOLO.<br />
          <span>NUNCA LO HAS ESTADO.</span>
        </h1>

        <p class="portada__descripcion">
          A veces, lo único que necesitamos es que alguien nos escuche. En NES queremos crear un espacio donde puedas ser tú mismo, expresarte sin miedo y encontrar personas dispuestas a acompañarte.
        </p>

        <div class="portada__acciones">
          <a routerLink="/" fragment="sobre-nosotros" class="btn-secundario">
            Conoce NES
          </a>
          <button type="button" class="btn-primario" (click)="irANecesitoHablar()">
            Necesito hablar
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .portada {
      position: relative;
      min-height: calc(100vh - 76px);
      display: flex;
      align-items: center;
      background: linear-gradient(180deg, var(--color-negro-profundo) 0%, var(--color-azul-noche) 55%, var(--color-negro-profundo) 100%);
      padding: 4.5rem 0;
      overflow: hidden;
    }

    .portada__fondo-radial {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 35%, rgba(38, 63, 104, 0.28) 0%, transparent 65%);
      pointer-events: none;
    }

    .portada__contenido {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 860px;
      animation: entradaSuave 0.8s ease-out both;
    }

    @keyframes entradaSuave {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .portada__logo-envoltorio {
      display: inline-flex;
      padding: 1rem;
      border-radius: 22px;
      background: rgba(16, 29, 54, 0.55);
      border: 1px solid var(--borde-sutil);
      margin-bottom: 1.75rem;
    }

    .portada__logo {
      width: 96px;
      height: 96px;
    }

    .portada__frase-secundaria {
      font-size: 0.88rem;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: var(--texto-secundario);
      margin-bottom: 1rem;
    }

    .portada__titulo {
      font-size: clamp(2.2rem, 5.2vw, 4rem);
      font-weight: 800;
      line-height: 1.12;
      margin-bottom: 1.5rem;

      span {
        color: rgba(242, 243, 245, 0.88);
      }
    }

    .portada__descripcion {
      font-size: clamp(1.02rem, 1.6vw, 1.18rem);
      color: var(--texto-secundario);
      max-width: 680px;
      margin: 0 auto 2.5rem;
      line-height: 1.75;
    }

    .portada__acciones {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
    }
  `]
})
export class PortadaComponent {
  private readonly router = inject(Router);
  private readonly contactoServicio = inject(ContactoServicio);

  irANecesitoHablar(): void {
    this.contactoServicio.seleccionarMotivo('necesito-hablar');
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}