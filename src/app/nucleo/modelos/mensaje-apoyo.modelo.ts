export interface MensajeApoyo {
  id: string;
  fraseCorta: string;
  reflexionExtendida: string;
  categoria: 'acompanamiento' | 'autoestima' | 'valentia' | 'respeto';
}