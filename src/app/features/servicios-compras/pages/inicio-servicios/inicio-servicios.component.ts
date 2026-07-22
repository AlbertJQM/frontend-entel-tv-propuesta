import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { EntelTvOpcion } from '../../../../models/entel-tv.models';
import { OpcionCardComponent } from '../../../../shared/components/opcion-card/opcion-card.component';

@Component({
  selector: 'app-inicio-servicios',
  standalone: true,
  imports: [CommonModule, OpcionCardComponent],
  templateUrl: './inicio-servicios.component.html',
  styleUrl: './inicio-servicios.component.css'
})
export class InicioServiciosComponent {
  readonly opciones: EntelTvOpcion[] = [
    {
      titulo: 'Paquetes de futbol',
      subtitulo: 'Solicita tu codigo futbolero para realizar compras.',
      etiqueta: 'Registro',
      ruta: '/servicios-compras/registro-futbol',
      icono: 'football'
    },
    {
      titulo: 'Tu numero de servicio',
      subtitulo: 'Consulta instancia de TV, internet o Android TV.',
      etiqueta: 'Conoce',
      ruta: '/servicios-compras/numero-servicio',
      icono: 'check'
    },
    {
      titulo: 'Paquetes mundialeros',
      subtitulo: 'Compra paquetes con tarjetas prepago.',
      etiqueta: 'Compra',
      ruta: '/servicios-compras/mundial',
      icono: 'wallet'
    },
    {
      titulo: 'Vigencia y detalle',
      subtitulo: 'Revisa tus compras y paquetes activos.',
      etiqueta: 'Consulta',
      ruta: '/servicios-compras/vigencia-compras',
      icono: 'search'
    }
  ];

  readonly stats = [
    { valor: '+45', texto: 'Ligas en vivo' },
    { valor: '+2,400', texto: 'Partidos al ano' },
    { valor: '4 max', texto: 'Dispositivos' }
  ];
}
