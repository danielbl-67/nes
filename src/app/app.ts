import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraNavegacionComponent } from './compartido/componentes/barra-navegacion/barra-navegacion.component';
import { PiePaginaComponent } from './compartido/componentes/pie-pagina/pie-pagina.component';
import { ContactoFlotanteComponent } from './compartido/componentes/contacto-flotante/contacto-flotante.component';
import { AvisoCookiesComponent } from './compartido/componentes/aviso-cookies/aviso-cookies.component';

@Component({
  
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    BarraNavegacionComponent,
    PiePaginaComponent,
    ContactoFlotanteComponent,
    AvisoCookiesComponent
  ],
  templateUrl: './app.html'
})
export class AppComponent {}