import { Routes } from '@angular/router';
import { LandingPageInicioComponent } from './page/landing-page-inicio/landing-page-inicio.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { JavaDayComponent } from './page/java-day/java-day.component';

export const routes: Routes = [
  {path: '', component: LandingPageInicioComponent},
  {path: 'javaday', component: JavaDayComponent, title: 'Java Day Amazonas 2027 | Garanta seu ingresso'},
  // {path: 'porqueJava',component:}
  {path: '**', component:NotFoundComponent }
];
