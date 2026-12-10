import { Component } from '@angular/core';

interface ValorNes {
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-mision-valores',
  standalone: true,
  template: `
    <section id="mision-valores" class="seccion seccion-oscura" aria-labelledby="titulo-valores">
      <div class="contenedor">
        <span class="etiqueta-seccion">Identidad y principios</span>
        <h2 id="titulo-valores" class="titulo-seccion">Nuestra misión y valores</h2>
        <p class="subtitulo-seccion">
          Cada paso que damos en NES se sostiene sobre seis compromisos fundamentales con las personas y nuestra comunidad.
        </p>

        <div class="valores-grid">
          @for (valor of valores; track valor.titulo) {
            <div class="valor-item">
              <div class="valor-item__marca" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <div>
                <h3>{{ valor.titulo }}</h3>
                <p>{{ valor.descripcion }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .seccion-oscura {
      background-color: rgba(16, 29, 54, 0.22);
      border-top: 1px solid rgba(38, 63, 104, 0.2);
      border-bottom: 1px solid rgba(38, 63, 104, 0.2);
    }

    .valores-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;

      @media (min-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 992px) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .valor-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 12px;
      background-color: rgba(8, 9, 13, 0.65);
      border: 1px solid var(--borde-sutil);
      transition: var(--transicion-suave);

      &:hover {
        border-color: var(--borde-hover);
      }

      h3 {
        font-size: 1.12rem;
        margin-bottom: 0.4rem;
      }

      p {
        font-size: 0.92rem;
        color: var(--texto-secundario);
      }
    }

    .valor-item__marca {
      flex-shrink: 0;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background-color: var(--color-azul-acero);
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `]
})
export class MisionValoresComponent {
  readonly valores: ValorNes[] = [
    {
      titulo: 'Empatía',
      descripcion: 'Ponernos en el lugar del otro desde la escucha auténtica y la sensibilidad.'
    },
    {
      titulo: 'Respeto',
      descripcion: 'Valorar la dignidad, historia y privacidad de cada persona sin condiciones.'
    },
    {
      titulo: 'Igualdad',
      descripcion: 'Garantizar un entorno inclusivo donde todas las personas sean tratadas con equidad.'
    },
    {
      titulo: 'Apoyo',
      descripcion: 'Brindar cercanía humana y orientación hacia recursos adecuados cuando más se necesita.'
    },
    {
      titulo: 'Superación',
      descripcion: 'Acompañar cada pequeño avance hacia el bienestar personal sin presiones.'
    },
    {
      titulo: 'Unión',
      descripcion: 'Tejer lazos comunitarios que demuestren que juntos somos más fuertes.'
    }
  ];
}