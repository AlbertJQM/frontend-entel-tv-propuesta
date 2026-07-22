import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class NavegacionControlService {
  private iniciado = false;

  constructor(
    private router: Router,
    private zone: NgZone
  ) {}

  bloquearRetrocesoEnOpciones(): void {
    if (this.iniciado) {
      return;
    }

    this.iniciado = true;

    // Mantiene una entrada artificial en el historial para que el retroceso del navegador no saque al usuario del flujo.
    history.pushState(null, '', location.href);
    window.addEventListener('popstate', () => {
      this.zone.run(() => {
        history.pushState(null, '', location.href);
        this.router.navigateByUrl(this.router.url);
      });
    });
  }
}
