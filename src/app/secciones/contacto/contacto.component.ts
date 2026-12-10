import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactoServicio } from '../../nucleo/servicios/contacto.servicio';
import { MotivoContacto } from '../../nucleo/modelos/contacto.modelo';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section id="contacto" class="seccion seccion-contacto" aria-labelledby="titulo-contacto">
      <div class="contenedor contacto-layout">
        <div class="contacto-intro">
          <span class="etiqueta-seccion">Contacto directo</span>
          <h2 id="titulo-contacto" class="titulo-seccion">Estamos aquí para escucharte</h2>
          <p class="contacto-subtitulo">
            No necesitas encontrar las palabras perfectas. Puedes empezar por contarnos lo que quieras.
          </p>

          <div class="tarjeta-nes privacidad-nota">
            <h3>Tu privacidad y seguridad</h3>
            <ul>
              <li>No almacenamos datos sensibles de salud en tu navegador.</li>
              <li>No necesitas indicar tu nombre real si prefieres mantener el anonimato.</li>
              <li>Tus datos se utilizan exclusivamente para responder a tu consulta conforme al RGPD.</li>
            </ul>
          </div>
        </div>

        <form [formGroup]="formulario" (ngSubmit)="enviar()" class="tarjeta-nes formulario-nes" novalidate>
          <div class="campo">
            <label for="nombre">Nombre o alias <span class="opcional">(opcional)</span></label>
            <input
              id="nombre"
              type="text"
              formControlName="nombre"
              placeholder="Cómo te gustaría que nos dirijamos a ti"
              autocomplete="name" />
          </div>

          <div class="campo">
            <label for="correo">Correo electrónico <span class="obligatorio">*</span></label>
            <input
              id="correo"
              type="email"
              formControlName="correo"
              placeholder="tu@correo.com"
              autocomplete="email"
              [attr.aria-invalid]="campoInvalido('correo')" />
            @if (campoInvalido('correo')) {
              <span class="error-texto" role="alert">
                Por favor, introduce una dirección de correo electrónico válida.
              </span>
            }
          </div>

          <div class="campo">
            <label for="motivo">Motivo del contacto <span class="obligatorio">*</span></label>
            <select id="motivo" formControlName="motivo">
              <option value="necesito-hablar">Necesito hablar</option>
              <option value="quiero-colaborar">Quiero colaborar</option>
              <option value="informacion-general">Información general</option>
              <option value="otras-consultas">Otras consultas</option>
            </select>
          </div>

          <div class="campo">
            <label for="mensaje">Mensaje <span class="obligatorio">*</span></label>
            <textarea
              id="mensaje"
              rows="5"
              formControlName="mensaje"
              placeholder="Escribe aquí lo que quieras compartir..."
              [attr.aria-invalid]="campoInvalido('mensaje')"></textarea>
            @if (campoInvalido('mensaje')) {
              <span class="error-texto" role="alert">
                Por favor, escribe un mensaje de al menos 10 caracteres.
              </span>
            }
          </div>

          <div class="campo-checkbox">
            <input
              id="privacidad"
              type="checkbox"
              formControlName="privacidadAceptada"
              [attr.aria-invalid]="campoInvalido('privacidadAceptada')" />
            <label for="privacidad">
              He leído y acepto la <a routerLink="/privacidad" class="enlace-legal">Política de Privacidad</a>. <span class="obligatorio">*</span>
            </label>
          </div>
          @if (campoInvalido('privacidadAceptada')) {
            <span class="error-texto" role="alert">
              Debes aceptar la política de privacidad para poder enviar el formulario.
            </span>
          }

          <!-- Campo honeypot invisible frente a envíos automatizados -->
          <div class="campo-oculto" aria-hidden="true">
            <label for="sitioWebSecundario">No rellenar</label>
            <input id="sitioWebSecundario" type="text" formControlName="trampaSpam" tabindex="-1" autocomplete="off" />
          </div>

          <button type="submit" class="btn-primario btn-enviar" [disabled]="enviando()">
            @if (enviando()) {
              Procesando solicitud...
            } @else {
              Enviar mensaje
            }
          </button>

          @if (mensajeResultado()) {
            <div
              class="alerta-resultado"
              [class.alerta-error]="esError()"
              role="status"
              aria-live="polite">
              {{ mensajeResultado() }}
            </div>
          }
        </form>
      </div>
    </section>
  `,
  styles: [`
    .seccion-contacto {
      background: linear-gradient(180deg, var(--color-negro-profundo) 0%, rgba(16, 29, 54, 0.35) 100%);
    }

    .contacto-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2.5rem;
      align-items: start;

      @media (min-width: 900px) {
        grid-template-columns: 0.95fr 1.05fr;
      }
    }

    .contacto-subtitulo {
      font-size: 1.08rem;
      color: var(--texto-secundario);
      margin-bottom: 2rem;
    }

    .privacidad-nota {
      h3 {
        font-size: 1.05rem;
        margin-bottom: 0.75rem;
      }

      ul {
        padding-left: 1.2rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: 0.9rem;
        color: var(--texto-secundario);
      }
    }

    .formulario-nes {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .campo {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;

      label {
        font-size: 0.9rem;
        font-weight: 500;
      }

      input, select, textarea {
        background-color: var(--color-negro-profundo);
        border: 1px solid var(--borde-sutil);
        border-radius: 10px;
        padding: 0.8rem 1rem;
        font-size: 0.95rem;
        color: var(--color-blanco-humo);
        transition: var(--transicion-suave);

        &:focus {
          border-color: var(--color-blanco-humo);
          outline: none;
        }
      }
    }

    .opcional {
      color: var(--texto-tenue);
      font-weight: 400;
      font-size: 0.82rem;
    }

    .obligatorio {
      color: #93b4eb;
    }

    .campo-checkbox {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      font-size: 0.88rem;
      color: var(--texto-secundario);

      input[type="checkbox"] {
        margin-top: 0.25rem;
        width: 17px;
        height: 17px;
        accent-color: var(--color-azul-acero);
      }
    }

    .enlace-legal {
      text-decoration: underline;
      color: var(--color-blanco-humo);
    }

    .error-texto {
      font-size: 0.82rem;
      color: #f3a6a6;
    }

    .campo-oculto {
      position: absolute;
      left: -9999px;
      opacity: 0;
    }

    .btn-enviar {
      width: 100%;
      margin-top: 0.4rem;
    }

    .alerta-resultado {
      padding: 1rem;
      border-radius: 10px;
      background-color: rgba(38, 63, 104, 0.45);
      border: 1px solid var(--borde-hover);
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .alerta-error {
      background-color: rgba(120, 30, 30, 0.35);
      border-color: rgba(243, 166, 166, 0.5);
    }
  `]
})
export class ContactoComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactoServicio = inject(ContactoServicio);

  readonly enviando = signal(false);
  readonly mensajeResultado = signal<string | null>(null);
  readonly esError = signal(false);

  readonly formulario = this.fb.nonNullable.group({
    nombre: [''],
    correo: ['', [Validators.required, Validators.email]],
    motivo: ['necesito-hablar' as MotivoContacto, [Validators.required]],
    mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    privacidadAceptada: [false, [Validators.requiredTrue]],
    trampaSpam: ['']
  });

  constructor() {
    effect(() => {
      const motivo = this.contactoServicio.motivoPreseleccionado();
      this.formulario.patchValue({ motivo }, { emitEvent: false });
    });
  }

  campoInvalido(nombreCampo: 'correo' | 'mensaje' | 'privacidadAceptada'): boolean {
    const control = this.formulario.controls[nombreCampo];
    return control.invalid && (control.dirty || control.touched);
  }

  async enviar(): Promise<void> {
    if (this.enviando()) return;

    // Protección antispam silenciosa
    if (this.formulario.controls.trampaSpam.value) {
      return;
    }

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.enviando.set(true);
    this.mensajeResultado.set(null);
    this.esError.set(false);

    try {
      const valores = this.formulario.getRawValue();
      const respuesta = await this.contactoServicio.enviarSolicitud({
        nombre: valores.nombre.trim() || undefined,
        correo: valores.correo.trim(),
        motivo: valores.motivo,
        mensaje: valores.mensaje.trim(),
        privacidadAceptada: valores.privacidadAceptada,
        fechaEnvio: new Date().toISOString()
      });

      this.mensajeResultado.set(respuesta.mensajeUsuario);
      if (respuesta.enviado) {
        this.formulario.reset({
          nombre: '',
          correo: '',
          motivo: 'necesito-hablar',
          mensaje: '',
          privacidadAceptada: false,
          trampaSpam: ''
        });
      }
    } catch {
      this.esError.set(true);
      this.mensajeResultado.set(
        'Ha ocurrido un problema al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.'
      );
    } finally {
      this.enviando.set(false);
    }
  }
}