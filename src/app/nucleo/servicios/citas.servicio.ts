import { Injectable, signal } from '@angular/core';
import { CitaEncuentro } from '../modelos/cita.modelo';

@Injectable({ providedIn: 'root' })
export class CitasServicio {
  /**
   * Sin eventos inventados. Se alimentará desde el backend oficial cuando se publiquen convocatorias.
   */
  readonly encuentros = signal<CitaEncuentro[]>([]);
  readonly cargando = signal<boolean>(false);
}