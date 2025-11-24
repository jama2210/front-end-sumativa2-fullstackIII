import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { RecoverComponent } from './components/recover/recover';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ResultsListComponent } from './components/results/results-list.component';
import { ResultRegisterComponent } from './components/results/result-register.component';
import { LabsListComponent } from './components/labs/labs-list.component';
import { LabsAdminComponent } from './components/labs/labs-admin.component';
import { UsersAdminComponent } from './components/users/users-admin.component';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated && authService.isAuthenticated()) {
    return true;
  }
  // redirigir al login
  return router.parseUrl('/login');
};

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Iniciar Sesión' },
  { path: 'register', component: RegisterComponent, title: 'Registrarse' },
  { path: 'recover', component: RecoverComponent, title: 'Recuperar Contraseña' },

  // Dashboard
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },

  // Results
  { path: 'results', component: ResultsListComponent, canActivate: [authGuard] },
  { path: 'results/create', component: ResultRegisterComponent, canActivate: [authGuard] },

  // Labs
  { path: 'labs', component: LabsListComponent, canActivate: [authGuard] },
  { path: 'labs/admin', component: LabsAdminComponent, canActivate: [authGuard] },

  // Users admin
  { path: 'users/admin', component: UsersAdminComponent, canActivate: [authGuard] },

  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
