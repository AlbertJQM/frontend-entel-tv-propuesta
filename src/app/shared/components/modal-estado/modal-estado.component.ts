import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-modal-estado',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './modal-estado.component.html',
  styleUrl: './modal-estado.component.css'
})
export class ModalEstadoComponent {
  @Input() abierto = false;
  @Input() tipo: 'info' | 'loading' = 'info';
  @Input() titulo = 'Informacion';
  @Input() mensaje = '';
  @Input() textoBoton = 'Aceptar';
  @Output() cerrar = new EventEmitter<void>();

  get esCarga(): boolean {
    return this.tipo === 'loading';
  }
}
