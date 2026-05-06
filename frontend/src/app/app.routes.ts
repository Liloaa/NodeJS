import { Routes } from '@angular/router';
import { Bilan } from './features/bilan/bilan';
import { Login } from './features/auth/login/login';
import { Ajout } from './features/ajout/ajout';
import { Liste } from './features/liste/liste';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'ajout', component: Ajout },
  { path: 'liste', component: Liste },
  { path: 'bilan', component: Bilan },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];