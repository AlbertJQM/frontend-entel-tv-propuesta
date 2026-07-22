import { Routes } from '@angular/router';

import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'autogestion'
      },
      {
        path: 'autogestion',
        loadChildren: () => import('./features/autogestion/autogestion.routes').then(m => m.autogestionRoutes)
      },
      {
        path: 'servicios-compras',
        loadChildren: () => import('./features/servicios-compras/servicios-compras.routes').then(m => m.serviciosComprasRoutes)
      },
      {
        path: '**',
        redirectTo: 'autogestion'
      }
    ]
  }
];
