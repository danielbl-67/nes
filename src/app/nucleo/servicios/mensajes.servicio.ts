import { Injectable, signal } from '@angular/core';
import { MensajeApoyo } from '../modelos/mensaje-apoyo.modelo';

@Injectable({ providedIn: 'root' })
export class MensajesServicio {
  /**
   * Colección inicial de mensajes validados.
   * Preparado para sincronizarse con una API REST mediante HttpClient en fases posteriores.
   */
  private readonly mensajesIniciales: MensajeApoyo[] = [
    {
      id: 'msg-1',
      fraseCorta: 'No tienes que estar bien todos los días.',
      reflexionExtendida:
        'Permitirte sentir tristeza, cansancio o vulnerabilidad no te hace débil. Cada proceso tiene su propio ritmo y está bien tomarse un respiro cuando lo necesites.',
      categoria: 'acompanamiento'
    },
    {
      id: 'msg-2',
      fraseCorta: 'Ser diferente nunca será un defecto.',
      reflexionExtendida:
        'Tu forma de ser, pensar o sentir aporta un valor único al mundo. Nadie debería obligarte a encajar en moldes que apagan tu identidad.',
      categoria: 'autoestima'
    },
    {
      id: 'msg-3',
      fraseCorta: 'Lo que estás viviendo no define quién eres.',
      reflexionExtendida:
        'Las etapas difíciles, el rechazo o el acoso son circunstancias que atraviesas, pero jamás determinan tu valor como persona ni tu futuro.',
      categoria: 'autoestima'
    },
    {
      id: 'msg-4',
      fraseCorta: 'Pedir ayuda también es ser valiente.',
      reflexionExtendida:
        'Dar el paso de compartir lo que llevas dentro requiere coraje. No tienes que cargar con todo en silencio; siempre hay alguien dispuesto a escucharte.',
      categoria: 'valentia'
    },
    {
      id: 'msg-5',
      fraseCorta: 'Mereces respeto, incluso en tus peores días.',
      reflexionExtendida:
        'La dignidad y el trato humano no dependen de tu estado de ánimo ni de tus logros. Mereces un entorno seguro y libre de juicios.',
      categoria: 'respeto'
    }
  ];

  readonly mensajes = signal<MensajeApoyo[]>(this.mensajesIniciales);
  readonly mensajeSeleccionado = signal<MensajeApoyo | null>(null);

  seleccionarMensaje(mensaje: MensajeApoyo | null): void {
    this.mensajeSeleccionado.set(mensaje);
  }
}