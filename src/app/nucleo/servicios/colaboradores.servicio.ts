import { Injectable, signal } from '@angular/core';
import { Colaborador } from '../modelos/colaborador.modelo';

@Injectable({ providedIn: 'root' })
export class ColaboradoresServicio {
  /**
   * Lista vacía hasta formalizar acuerdos reales con entidades y empresas.
   */
  readonly colaboradores = signal<Colaborador[]>([]);
}