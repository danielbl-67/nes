import { Component } from '@angular/core';
import { PortadaComponent } from '../portada/portada.component';
import { SobreNosotrosComponent } from '../sobre-nosotros/sobre-nosotros.component';
import { MisionValoresComponent } from '../mision-valores/mision-valores.component';
import { NuestroApoyoComponent } from '../nuestro-apoyo/nuestro-apoyo.component';
import { MensajesComponent } from '../mensajes/mensajes.component';
import { EncuentrosComponent } from '../encuentros/encuentros.component';
import { RopaNesComponent } from '../ropa-nes/ropa-nes.component';
import { ColaboracionesComponent } from '../colaboraciones/colaboraciones.component';
import { ContactoComponent } from '../contacto/contacto.component';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    PortadaComponent,
    SobreNosotrosComponent,
    MisionValoresComponent,
    NuestroApoyoComponent,
    MensajesComponent,
    EncuentrosComponent,
    RopaNesComponent,
    ColaboracionesComponent,
    ContactoComponent
  ],
  template: `
    <app-portada />
    <app-sobre-nosotros />
    <app-mision-valores />
    <app-nuestro-apoyo />
    <app-mensajes />
    <app-encuentros />
    <app-ropa-nes />
    <app-colaboraciones />
    <app-contacto />
  `
})
export class InicioComponent {}