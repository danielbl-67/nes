export type TipoColaborador = 'empresa' | 'asociacion' | 'fundacion' | 'organizacion';

export interface Colaborador {
  id: string;
  nombre: string;
  tipo: TipoColaborador;
  logoUrl: string;
  sitioWeb?: string;
  descripcion?: string;
}