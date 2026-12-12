import { Routes } from '@angular/router';
import { InicioComponent } from './secciones/inicio/inicio.component';

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'NES — No estás solo. Nunca lo has estado.'
  },
  
  {
    path: '**',
    redirectTo: ''
  }
];