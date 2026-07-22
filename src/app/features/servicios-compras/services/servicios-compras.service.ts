import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServiciosComprasService {
  registrarPaqueteFutbol(): Observable<boolean> {
    // TODO: integrar endpoint de registro de paquetes de futbol.
    return of(true);
  }

  consultarCodigoFutbolero(): Observable<boolean> {
    // TODO: integrar endpoint de consulta o reenvio del codigo futbolero.
    return of(true);
  }
}
