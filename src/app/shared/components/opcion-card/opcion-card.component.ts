import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EntelTvOpcion } from '../../../models/entel-tv.models';

@Component({
  selector: 'app-opcion-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './opcion-card.component.html',
  styleUrl: './opcion-card.component.css'
})
export class OpcionCardComponent {
  @Input({ required: true }) opcion!: EntelTvOpcion;
}
