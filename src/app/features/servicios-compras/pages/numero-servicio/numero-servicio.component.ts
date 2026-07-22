import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';

import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-numero-servicio',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, LayoutOperacionComponent, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './numero-servicio.component.html',
  styleUrl: './numero-servicio.component.css'
})
export class NumeroServicioComponent {
  config: EntelTvOperacion = {
    titulo: 'Conoce tu numero de servicio',
    subtitulo: '- Instancia -',
    icono: 'check',
    volverA: '/servicios-compras',
    pasos: [{ etiqueta: 'Coloca tus datos', activo: true }, { etiqueta: 'Tu numero de servicio' }]
  };

  form = new FormGroup({
    nombres: new FormControl('', { nonNullable: true, validators: Validators.required }),
    apellidos: new FormControl('', { nonNullable: true, validators: Validators.required }),
    documento: new FormControl('', { nonNullable: true, validators: Validators.required }),
    complemento: new FormControl('', { nonNullable: true }),
    medio: new FormControl('', { nonNullable: true, validators: Validators.required }),
    contacto: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  constructor(private router: Router) {}

  encontrar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    // TODO: conectar con endpoint real para obtener el numero de servicio.
    this.router.navigate(['/servicios-compras']);
  }

  cancelar(): void {
    this.router.navigate(['/servicios-compras']);
  }
}
