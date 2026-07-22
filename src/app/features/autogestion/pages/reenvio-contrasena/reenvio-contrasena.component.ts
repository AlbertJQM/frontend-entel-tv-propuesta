import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-reenvio-contrasena',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, LayoutOperacionComponent, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './reenvio-contrasena.component.html',
  styleUrl: './reenvio-contrasena.component.css'
})
export class ReenvioContrasenaComponent {
  config: EntelTvOperacion = {
    titulo: 'Autogestiona tu cuenta',
    icono: 'gear',
    volverA: '/autogestion',
    pasos: [{ etiqueta: 'Ingresa tus datos', completado: true }, { etiqueta: 'Reenvío de contraseña', activo: true }]
  };

  form = new FormGroup({
    usuario: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  constructor(private router: Router) {}

  reenviar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    // TODO: conectar con endpoint real de reenvio de contrasena.
    this.router.navigate(['/autogestion']);
  }

  cancelar(): void {
    this.router.navigate(['/autogestion']);
  }
}
