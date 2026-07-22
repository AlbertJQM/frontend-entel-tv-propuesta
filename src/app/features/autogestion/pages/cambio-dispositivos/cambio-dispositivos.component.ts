import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { EntelTvDispositivo, EntelTvOperacion } from '../../../../models/entel-tv.models';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-cambio-dispositivos',
  standalone: true,
  imports: [CommonModule, LayoutOperacionComponent],
  templateUrl: './cambio-dispositivos.component.html',
  styleUrl: './cambio-dispositivos.component.css'
})
export class CambioDispositivosComponent {
  config: EntelTvOperacion = {
    titulo: 'Autogestiona tu cuenta',
    icono: 'gear',
    volverA: '/autogestion',
    pasos: [{ etiqueta: 'Ingresa tus datos', completado: true }, { etiqueta: 'Tus dispositivos', activo: true }]
  };

  readonly dispositivos: EntelTvDispositivo[] = [
    { nombre: 'Ra Galaxy S24 Ultra', tipo: 'MÓVIL', licencia: 'Móvil' },
    { nombre: 'Android TV Living', tipo: 'ANDROID TV', licencia: 'Android TV' }
  ];

  constructor(private router: Router) {}

  eliminar(dispositivo: EntelTvDispositivo): void {
    // TODO: conectar con endpoint real de baja de dispositivo asociado.
    console.info('Dispositivo pendiente de eliminar', dispositivo);
  }

  volver(): void {
    this.router.navigate(['/autogestion']);
  }
}
