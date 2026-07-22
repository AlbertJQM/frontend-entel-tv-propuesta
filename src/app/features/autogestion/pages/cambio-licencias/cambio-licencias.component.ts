import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AutogestionService } from '../../services/autogestion.service';
import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-cambio-licencias',
  standalone: true,
  imports: [ReactiveFormsModule, LayoutOperacionComponent, AccionesFormularioComponent],
  templateUrl: './cambio-licencias.component.html',
  styleUrl: './cambio-licencias.component.css'
})
export class CambioLicenciasComponent {
  config: EntelTvOperacion = {
    titulo: 'Autogestiona tu cuenta',
    icono: 'gear',
    volverA: '/autogestion',
    pasos: [{ etiqueta: 'Ingresa tus datos', completado: true }, { etiqueta: 'Cambio de licencias', activo: true }]
  };

  form = new FormGroup({
    moviles: new FormControl(2, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
    android: new FormControl(2, { nonNullable: true, validators: [Validators.required, Validators.min(0)] })
  });

  constructor(
    private router: Router,
    private autogestionService: AutogestionService
  ) {}

  cambiar(campo: 'moviles' | 'android', delta: number): void {
    const control = this.form.controls[campo];
    control.setValue(Math.max(0, control.value + delta));
  }

  modificar(): void {
    if (this.form.invalid) {
      return;
    }

    this.autogestionService.modificarLicencias().subscribe(() => this.router.navigate(['/autogestion']));
  }

  cancelar(): void {
    this.router.navigate(['/autogestion']);
  }
}
