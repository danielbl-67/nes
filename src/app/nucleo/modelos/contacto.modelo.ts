export type MotivoContacto =
  | 'necesito-hablar'
  | 'quiero-colaborar'
  | 'informacion-general'
  | 'otras-consultas';

export interface SolicitudContacto {
  nombre?: string;
  correo: string;
  motivo: MotivoContacto;
  mensaje: string;
  privacidadAceptada: boolean;
  fechaEnvio: string;
}

export interface RespuestaBackendContacto {
  enviado: boolean;
  pendienteIntegracion: boolean;
  mensajeUsuario: string;
}