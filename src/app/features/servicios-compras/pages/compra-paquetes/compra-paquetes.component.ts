import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { EntelTvOperacion, EntelTvPaquete } from '../../../../models/entel-tv.models';

@Component({
  selector: 'app-compra-paquetes',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  templateUrl: './compra-paquetes.component.html',
  styleUrl: './compra-paquetes.component.css'
})
export class CompraPaquetesComponent {
  config: EntelTvOperacion = {
    titulo: 'Paquetes Mundialeros',
    icono: 'wallet',
    volverA: '/servicios-compras',
    pasos: [{ etiqueta: 'Elige tu paquete', activo: true }]
  };

  readonly paquetes: EntelTvPaquete[] = [
    { nombre: 'Paquete Mundial 50', dias: 60, precio: 'Bs 50', accesos: '2 accesos', canales: 27 },
    { nombre: 'Paquete Mundial 30', dias: 30, precio: 'Bs 30', accesos: '2 accesos', canales: 27 },
    { nombre: 'Paquete Mundial 10', dias: 5, precio: 'Bs 10', accesos: '1 acceso', canales: 27 }
  ];

  comprar(paquete: EntelTvPaquete): void {
    // TODO: conectar con endpoint real de compra de paquetes mundialeros.
    console.info('Paquete seleccionado', paquete);
  }
}
