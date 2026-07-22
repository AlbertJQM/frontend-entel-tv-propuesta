import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AutogestionService {
  validarUsuario(usuario: string, contrasena: string): Observable<{ nombre: string; usuario: string }> {
    // TODO: reemplazar este stub por el endpoint real de autenticacion de autogestion.
    return of({ nombre: 'SOPORTE DE APLICACIONES - MILKA CASTILLO', usuario: usuario || 'A50083' });
  }

  cambiarContrasena(): Observable<boolean> {
    // TODO: conectar con el servicio real de cambio de contrasena.
    return of(true);
  }

  modificarLicencias(): Observable<boolean> {
    // TODO: conectar con el servicio real de cambio de licencias.
    return of(true);
  }
}
