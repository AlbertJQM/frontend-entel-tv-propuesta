import { Routes } from '@angular/router';

import { CambioContrasenaComponent } from './pages/cambio-contrasena/cambio-contrasena.component';
import { CambioDispositivosComponent } from './pages/cambio-dispositivos/cambio-dispositivos.component';
import { CambioLicenciasComponent } from './pages/cambio-licencias/cambio-licencias.component';
import { InicioAutogestionComponent } from './pages/inicio-autogestion/inicio-autogestion.component';
import { LoginAutogestionComponent } from './pages/login-autogestion/login-autogestion.component';
import { ReenvioContrasenaComponent } from './pages/reenvio-contrasena/reenvio-contrasena.component';

export const autogestionRoutes: Routes = [
  { path: '', component: InicioAutogestionComponent },
  { path: 'cambio-contrasena', component: LoginAutogestionComponent, data: { flujo: 'cambio-contrasena' } },
  { path: 'cambio-contrasena/formulario', component: CambioContrasenaComponent },
  { path: 'reenvio-contrasena', component: ReenvioContrasenaComponent },
  { path: 'cambio-licencias', component: LoginAutogestionComponent, data: { flujo: 'cambio-licencias' } },
  { path: 'cambio-licencias/formulario', component: CambioLicenciasComponent },
  { path: 'cambio-dispositivos', component: LoginAutogestionComponent, data: { flujo: 'cambio-dispositivos' } },
  { path: 'cambio-dispositivos/detalle', component: CambioDispositivosComponent }
];
