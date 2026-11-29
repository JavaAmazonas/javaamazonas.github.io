import { Routes } from '@angular/router';
import { LandingPageInicioComponent } from './page/landing-page-inicio/landing-page-inicio.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  {path: '', component: LandingPageInicioComponent},
  // Página do evento carregada sob demanda: não pesa no bundle inicial da home.
  {
    path: 'javaday',
    loadComponent: () => import('./page/java-day/java-day.component').then((m) => m.JavaDayComponent),
    title: 'Java Day Amazonas 2027 | Garanta seu ingresso',
  },
  // {path: 'porqueJava',component:}
  {path: '**', component:NotFoundComponent }
];
