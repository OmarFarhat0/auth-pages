import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'signin',
    pathMatch: 'full',
    loadComponent() {
      return import('./pages/login/login.page').then((m) => m.LoginPage);
    },
  },
  {
    path: 'signup',
    pathMatch: 'full',
    loadComponent() {
      return import('./pages/register/register.page').then((m) => m.RegisterPage);
    },
  },
];
