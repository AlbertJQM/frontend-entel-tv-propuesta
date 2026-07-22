import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-acciones-formulario',
  standalone: true,
  templateUrl: './acciones-formulario.component.html',
  styleUrl: './acciones-formulario.component.css'
})
export class AccionesFormularioComponent {
  @Input() textoPrincipal = 'Aceptar';
  @Input() deshabilitado = false;
  @Output() principal = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();
}
