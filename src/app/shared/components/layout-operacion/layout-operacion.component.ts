import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EntelTvOperacion } from '../../../models/entel-tv.models';
import { LogoEntelTvComponent } from '../logo-entel-tv/logo-entel-tv.component';

@Component({
  selector: 'app-layout-operacion',
  standalone: true,
  imports: [CommonModule, RouterLink, LogoEntelTvComponent],
  templateUrl: './layout-operacion.component.html',
  styleUrl: './layout-operacion.component.css'
})
export class LayoutOperacionComponent {
  @Input({ required: true }) config!: EntelTvOperacion;
  @Input() accionLateralTexto = '';
  @Output() accionLateral = new EventEmitter<void>();
}
