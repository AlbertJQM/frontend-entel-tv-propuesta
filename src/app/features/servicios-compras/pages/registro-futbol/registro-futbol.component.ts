import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';

import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { DialogCodigoFutboleroComponent } from '../../../../shared/components/dialog-codigo-futbolero/dialog-codigo-futbolero.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-registro-futbol',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatDialogModule, LayoutOperacionComponent, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './registro-futbol.component.html',
  styleUrl: './registro-futbol.component.css'
})
export class RegistroFutbolComponent {
  config: EntelTvOperacion = {
    titulo: 'Paquetes MUNDIALEROS',
    icono: 'football',
    volverA: '/servicios-compras',
    pasos: [{ etiqueta: 'Regístrate', activo: true }, { etiqueta: 'Compra' }]
  };

  form = new FormGroup({
    documento: new FormControl('', { nonNullable: true, validators: Validators.required }),
    complemento: new FormControl('', { nonNullable: true }),
    instancia: new FormControl('', { nonNullable: true, validators: Validators.required }),
    medio: new FormControl('', { nonNullable: true, validators: Validators.required }),
    contacto: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  constructor(
    private router: Router,
    private dialog: MatDialog
  ) {}

  abrirCodigoFutbolero(): void {
    this.dialog.open(DialogCodigoFutboleroComponent, {
      width: 'min(58rem, 94vw)',
      panelClass: 'entel-tv-dialog'
    });
  }

  suscribir(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    // TODO: conectar con endpoint real de registro del paquete futbolero.
    this.router.navigate(['/servicios-compras/paquetes']);
  }

  cancelar(): void {
    this.router.navigate(['/servicios-compras']);
  }
}
