import { Routes } from '@angular/router';
import { InicioComponent } from './secciones/inicio/inicio.component';

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'NES — No estás solo. Nunca lo has estado.'
  },
  {
    path: 'privacidad',
    loadComponent: () =>
      import('./legal/privacidad/privacidad.component').then((m) => m.PrivacidadComponent),
    title: 'Política de Privacidad — NES'
  },
  {
    path: 'terminos',
    loadComponent: () =>
      import('./legal/terminos/terminos.component').then((m) => m.TerminosComponent),
    title: 'Términos y Aviso Legal — NES'
  },
  {
    path: 'cookies',
    loadComponent: () =>
      import('./legal/cookies/cookies.component').then((m) => m.CookiesComponent),
    title: 'Política de Cookies — NES'
  },
  {
    path: '**',
    redirectTo: ''
  }
];