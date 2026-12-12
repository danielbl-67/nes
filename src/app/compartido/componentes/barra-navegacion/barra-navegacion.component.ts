import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContactoServicio } from '../../../nucleo/servicios/contacto.servicio';

interface EnlaceNavegacion {
  etiqueta: string;
  fragmento: string;
}

@Component({
  selector: 'app-barra-navegacion',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="cabecera" [class.cabecera--desplazada]="desplazada()">
      <div class="contenedor cabecera__contenido">
        <a routerLink="/" fragment="inicio" class="cabecera__marca" aria-label="NES - Volver al inicio" (click)="cerrarMenu()">
          <img src="/images/logoNESB.webp" alt="Logotipo oficial de NES" class="logo-nes cabecera__logo" width="44" height="44" />
          <span class="cabecera__nombre">NES</span>
        </a>

        <nav class="nav-escritorio" aria-label="Navegación principal">
          <ul class="nav-escritorio__lista">
            @for (item of enlaces; track item.fragmento) {
              <li>
                <a
                  routerLink="/"
                  [fragment]="item.fragmento"
                  class="nav-escritorio__enlace"
                  [class.activo]="seccionActiva() === item.fragmento"
                  (click)="seleccionarSeccion(item.fragmento)">
                  {{ item.etiqueta }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="cabecera__acciones">
          <button type="button" class="btn-primario btn-cta-nav" (click)="irANecesitoHablar()">
            Necesito hablar
          </button>

          <button
            type="button"
            class="btn-menu-movil"
            [attr.aria-expanded]="menuAbierto()"
            aria-controls="menu-movil-nes"
            aria-label="Abrir o cerrar menú de navegación"
            (click)="alternarMenu()">
            <span class="linea" [class.abierta]="menuAbierto()"></span>
            <span class="linea" [class.abierta]="menuAbierto()"></span>
            <span class="linea" [class.abierta]="menuAbierto()"></span>
          </button>
        </div>
      </div>

      @if (menuAbierto()) {
        <nav id="menu-movil-nes" class="nav-movil" aria-label="Menú móvil">
          <ul class="nav-movil__lista">
            @for (item of enlaces; track item.fragmento) {
              <li>
                <a
                  routerLink="/"
                  [fragment]="item.fragmento"
                  class="nav-movil__enlace"
                  [class.activo]="seccionActiva() === item.fragmento"
                  (click)="seleccionarSeccion(item.fragmento)">
                  {{ item.etiqueta }}
                </a>
              </li>
            }
            <li class="nav-movil__cta">
              <button type="button" class="btn-primario w-full" (click)="irANecesitoHablar()">
                Necesito hablar
              </button>
            </li>
          </ul>
        </nav>
      }
    </header>
  `,
  styles: [`
    .cabecera {
      position: sticky;
      top: 0;
      z-index: 1000;
      background-color: rgba(8, 9, 13, 0.82);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(38, 63, 104, 0.28);
      transition: var(--transicion-suave);
    }

    .cabecera--desplazada {
      background-color: rgba(8, 9, 13, 0.94);
      box-shadow: 0 8px 24px rgba(8, 9, 13, 0.7);
    }

    .cabecera__contenido {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 76px;
      gap: 1rem;
    }

    .cabecera__marca {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      font-family: var(--fuente-titulos);
      font-weight: 800;
      font-size: 1.25rem;
      letter-spacing: 0.08em;
    }

    .cabecera__logo {
      width: 42px;
      height: 42px;
    }

    .nav-escritorio {
      display: none;
    }

    @media (min-width: 1080px) {
      .nav-escritorio {
        display: block;
      }
    }

    .nav-escritorio__lista {
      display: flex;
      align-items: center;
      list-style: none;
      gap: 1.25rem;
    }

    .nav-escritorio__enlace {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--texto-secundario);
      padding: 0.4rem 0.2rem;
      position: relative;
      transition: var(--transicion-suave);

      &:hover, &.activo {
        color: var(--color-blanco-humo);
      }

      &::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: -2px;
        width: 0;
        height: 2px;
        background-color: var(--color-azul-acero);
        transition: width 0.25s ease;
      }

      &:hover::after, &.activo::after {
        width: 100%;
        background-color: var(--color-blanco-humo);
      }
    }

    .cabecera__acciones {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }

    .btn-cta-nav {
      padding: 0.6rem 1.15rem;
      font-size: 0.88rem;
    }

    .btn-menu-movil {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      width: 40px;
      height: 40px;
      background: rgba(16, 29, 54, 0.7);
      border: 1px solid var(--borde-sutil);
      border-radius: 8px;
      padding: 0 9px;
      cursor: pointer;

      @media (min-width: 1080px) {
        display: none;
      }

      .linea {
        display: block;
        width: 100%;
        height: 2px;
        background-color: var(--color-blanco-humo);
        transition: var(--transicion-suave);
      }

      .linea.abierta:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      .linea.abierta:nth-child(2) {
        opacity: 0;
      }
      .linea.abierta:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }
    }

    .nav-movil {
      background-color: var(--color-negro-profundo);
      border-bottom: 1px solid var(--borde-sutil);
      padding: 1.25rem 1.5rem 1.75rem;
    }

    .nav-movil__lista {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .nav-movil__enlace {
      display: block;
      padding: 0.65rem 0.75rem;
      border-radius: 8px;
      color: var(--texto-secundario);
      font-weight: 500;

      &:hover, &.activo {
        background-color: var(--color-azul-noche);
        color: var(--color-blanco-humo);
      }
    }

    .nav-movil__cta {
      margin-top: 0.75rem;
      .w-full { width: 100%; }
    }
  `]
})
export class BarraNavegacionComponent {
  private readonly router = inject(Router);
  private readonly contactoServicio = inject(ContactoServicio);

  readonly desplazada = signal(false);
  readonly menuAbierto = signal(false);
  readonly seccionActiva = signal('inicio');

  readonly enlaces: EnlaceNavegacion[] = [
    { etiqueta: 'Inicio', fragmento: 'inicio' },
    { etiqueta: 'Sobre nosotros', fragmento: 'sobre-nosotros' },
    { etiqueta: 'Nuestro apoyo', fragmento: 'nuestro-apoyo' },
    { etiqueta: 'Mensajes', fragmento: 'mensajes' },
    { etiqueta: 'Encuentros', fragmento: 'encuentros' },
    { etiqueta: 'NES Clothing', fragmento: 'nes-clothing' },
    { etiqueta: 'Colaboraciones', fragmento: 'colaboraciones' },
    { etiqueta: 'Contacto', fragmento: 'contacto' }
  ];

  @HostListener('window:scroll')
  alHacerScroll(): void {
    this.desplazada.set(window.scrollY > 24);
  }

  alternarMenu(): void {
    this.menuAbierto.update((v) => !v);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }

  seleccionarSeccion(fragmento: string): void {
    this.seccionActiva.set(fragmento);
    this.cerrarMenu();
  }

  irANecesitoHablar(): void {
    this.contactoServicio.seleccionarMotivo('necesito-hablar');
    this.cerrarMenu();
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}