import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register.component';
import { PrincipalComponent } from './pages/principal/principal.component';
import { PaginasWebsComponent } from './pages/sistemaweb/sistemaweb.component';
import { AdministradorComponent } from './pages/administrador/administrador.component';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'principal', component: PrincipalComponent },
  { path: 'sistemaweb', component: PaginasWebsComponent },
  { path: 'administrador', component: AdministradorComponent }
];
