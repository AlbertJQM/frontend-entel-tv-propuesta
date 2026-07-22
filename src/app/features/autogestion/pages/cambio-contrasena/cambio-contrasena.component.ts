import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

import { AutogestionService } from '../../services/autogestion.service';
import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-cambio-contrasena',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, LayoutOperacionComponent, AccionesFormularioComponent],
  templateUrl: './cambio-contrasena.component.html',
  styleUrl: './cambio-contrasena.component.css'
})
export class CambioContrasenaComponent {
  config: EntelTvOperacion = {
    titulo: 'Autogestiona tu cuenta',
    icono: 'gear',
    volverA: '/autogestion',
    pasos: [{ etiqueta: 'Ingresa tus datos', completado: true }, { etiqueta: 'Cambio de contraseña', activo: true }]
  };

  form = new FormGroup({
    usuario: new FormControl('✓ A50083', { nonNullable: true }),
    actual: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
    nueva: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8), Validators.maxLength(15)] }),
    confirmacion: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] })
  });

  constructor(
    private router: Router,
    private autogestionService: AutogestionService
  ) {}

  cambiar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    // TODO: validar coincidencia de contrasenas cuando el endpoint devuelva reglas definitivas.
    this.autogestionService.cambiarContrasena().subscribe(() => this.router.navigate(['/autogestion']));
  }

  cancelar(): void {
    this.router.navigate(['/autogestion']);
  }
}
