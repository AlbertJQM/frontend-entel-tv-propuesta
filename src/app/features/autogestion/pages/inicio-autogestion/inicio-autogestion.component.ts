import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { ModalEstadoComponent } from '../../../../shared/components/modal-estado/modal-estado.component';

type SeccionAutogestion = 'contrasena' | 'reenvio' | 'licencias' | 'dispositivos';

@Component({
  selector: 'app-inicio-autogestion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, CaptchaPlaceholderComponent, ModalEstadoComponent],
  templateUrl: './inicio-autogestion.component.html',
  styleUrl: './inicio-autogestion.component.css',
  animations: [
    trigger('cambioPanel', [
      transition('* => *', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('180ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class InicioAutogestionComponent {
  seccionActiva: SeccionAutogestion = 'contrasena';
  pasoActual = 1;
  modalAbierto = false;
  modalTitulo = '';
  modalMensaje = '';

  opciones: Array<{ id: SeccionAutogestion; icono: string; titulo: string }> = [
    { id: 'contrasena', icono: 'lock', titulo: 'Cambio de Contrasena' },
    { id: 'reenvio', icono: 'mail', titulo: 'Reenvio de Contrasena' },
    { id: 'licencias', icono: 'article', titulo: 'Cambio de Licencias' },
    { id: 'dispositivos', icono: 'devices', titulo: 'Cambio de Dispositivos' }
  ];

  credencialesForm = new FormGroup({
    usuario: new FormControl('', { nonNullable: true, validators: Validators.required }),
    contrasena: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  reenvioIngresoForm = new FormGroup({
    usuario: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  contrasenaDetalleForm = new FormGroup({
    usuario: new FormControl('A50083', { nonNullable: true, validators: Validators.required }),
    actual: new FormControl('', { nonNullable: true, validators: Validators.required }),
    nueva: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
    confirmar: new FormControl('', { nonNullable: true, validators: Validators.required })
  });

  licenciasDetalleForm = new FormGroup({
    moviles: new FormControl(2, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
    android: new FormControl(2, { nonNullable: true, validators: [Validators.required, Validators.min(0)] })
  });

  dispositivos = [
    { nombre: 'Ra Galaxy S24 Ultra', licencia: 'Movil' },
    { nombre: 'Samsung QLED 65"', licencia: 'Android TV' },
    { nombre: 'MacBook Pro M3', licencia: 'Web Browser' }
  ];

  get requiereContrasena(): boolean {
    return this.seccionActiva !== 'reenvio';
  }

  get ingresoForm(): FormGroup {
    return this.seccionActiva === 'reenvio' ? this.reenvioIngresoForm : this.credencialesForm;
  }

  cambiarSeccion(seccion: SeccionAutogestion): void {
    this.seccionActiva = seccion;
    this.pasoActual = 1;
    this.limpiarFormularios();
  }

  continuar(): void {
    const form = this.ingresoForm;
    form.markAllAsTouched();
    if (form.invalid) {
      return;
    }

    // TODO: validar usuario/contrasena y token reCAPTCHA con el servicio real de autogestion.
    if (this.seccionActiva === 'contrasena') {
      this.contrasenaDetalleForm.controls.usuario.setValue(this.credencialesForm.controls.usuario.value);
    }
    this.pasoActual = 2;
  }

  volverPaso(): void {
    // Al volver al ingreso se limpian los datos para evitar reutilizar credenciales o valores parciales.
    this.limpiarFormularios();
    this.pasoActual = 1;
  }

  ajustarLicencias(campo: 'moviles' | 'android', delta: number): void {
    const control = this.licenciasDetalleForm.controls[campo];
    control.setValue(Math.max(0, control.value + delta));
  }

  ejecutar(titulo: string): void {
    if (this.seccionActiva === 'contrasena') {
      this.contrasenaDetalleForm.markAllAsTouched();
      if (this.contrasenaDetalleForm.invalid) {
        return;
      }
    }

    if (this.seccionActiva === 'licencias') {
      this.licenciasDetalleForm.markAllAsTouched();
      if (this.licenciasDetalleForm.invalid) {
        return;
      }
    }

    // TODO: conectar esta accion con el endpoint real correspondiente.
    this.modalTitulo = titulo;
    this.modalMensaje = 'Operacion preparada. Queda pendiente conectar el servicio real.';
    this.modalAbierto = true;
  }

  private limpiarFormularios(): void {
    this.credencialesForm.reset({ usuario: '', contrasena: '', captcha: false });
    this.reenvioIngresoForm.reset({ usuario: '', captcha: false });
    this.contrasenaDetalleForm.reset({ usuario: '', actual: '', nueva: '', confirmar: '' });
    this.licenciasDetalleForm.reset({ moviles: 2, android: 2 });
  }
}
