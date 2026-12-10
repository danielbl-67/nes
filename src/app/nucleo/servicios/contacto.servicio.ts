import { Injectable, signal } from '@angular/core';
import { MotivoContacto, RespuestaBackendContacto, SolicitudContacto } from '../modelos/contacto.modelo';

@Injectable({ providedIn: 'root' })
export class ContactoServicio {
  /**
   * Permite preseleccionar el motivo desde otras secciones (ej. "Necesito hablar" o "Quiero colaborar").
   */
  readonly motivoPreseleccionado = signal<MotivoContacto>('necesito-hablar');

  /**
   * Configuración externa preparada para futuras integraciones oficiales (ej. WhatsApp Business o Endpoint REST).
   * Mantener en null mientras no existan credenciales oficiales verificadas.
   */
  readonly configuracionExterna = {
    endpointApiContacto: null as string | null,
    numeroWhatsappOficial: null as string | null
  };

  seleccionarMotivo(motivo: MotivoContacto): void {
    this.motivoPreseleccionado.set(motivo);
  }

  /**
   * Procesa el envío de contacto sin simular envíos falsos cuando el backend aún no está conectado.
   * No persiste datos sensibles en localStorage.
   */
  async enviarSolicitud(solicitud: SolicitudContacto): Promise<RespuestaBackendContacto> {
    if (!this.configuracionExterna.endpointApiContacto) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return {
        enviado: false,
        pendienteIntegracion: true,
        mensajeUsuario:
          'Tu mensaje ha sido validado correctamente. El canal de recepción directa está en fase de conexión con el servidor oficial de NES (pendiente de integración backend). No se ha almacenado información sensible en tu dispositivo.'
      };
    }

    // Estructura lista para conectar con fetch / HttpClient cuando exista endpointApiContacto
    const respuesta = await fetch(this.configuracionExterna.endpointApiContacto, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(solicitud)
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo completar la comunicación con el servidor.');
    }

    return {
      enviado: true,
      pendienteIntegracion: false,
      mensajeUsuario: 'Hemos recibido tu mensaje. Gracias por confiar en NES.'
    };
  }
}