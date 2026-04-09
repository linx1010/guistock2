import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'estoque',
    pathMatch: 'full'
  },
  {
    path: 'estoque',
    loadComponent: () =>import('./pages/estoque/estoque').then(m => m.Estoque)},
  {
    path: 'produtos',loadComponent: () =>import('./pages/produtos/produtos').then(m => m.Produtos)
  }
];
