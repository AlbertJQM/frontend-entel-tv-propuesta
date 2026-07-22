import { Routes } from '@angular/router';

import { CompraPaquetesComponent } from './pages/compra-paquetes/compra-paquetes.component';
import { InicioServiciosComponent } from './pages/inicio-servicios/inicio-servicios.component';
import { NumeroServicioComponent } from './pages/numero-servicio/numero-servicio.component';
import { RegistroFutbolComponent } from './pages/registro-futbol/registro-futbol.component';
import { VigenciaComprasComponent } from './pages/vigencia-compras/vigencia-compras.component';

export const serviciosComprasRoutes: Routes = [
  { path: '', component: InicioServiciosComponent },
  { path: 'registro-futbol', component: RegistroFutbolComponent },
  { path: 'numero-servicio', component: NumeroServicioComponent },
  { path: 'paquetes', component: CompraPaquetesComponent },
  { path: 'compra-paquetes', component: CompraPaquetesComponent },
  { path: 'mundial', component: CompraPaquetesComponent },
  { path: 'vigencia-compras', component: VigenciaComprasComponent }
];
