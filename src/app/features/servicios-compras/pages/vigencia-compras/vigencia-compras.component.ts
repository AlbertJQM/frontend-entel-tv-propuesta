import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';

@Component({
  selector: 'app-vigencia-compras',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './vigencia-compras.component.html',
  styleUrl: './vigencia-compras.component.css'
})
export class VigenciaComprasComponent {
  consultaForm = new FormGroup({
    instancia: new FormControl('', { nonNullable: true, validators: Validators.required }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  readonly metricas = [
    { icono: '✓', valor: '2', texto: 'Planes activos' },
    { icono: '15', valor: '15 Jul', texto: 'Proximo venc.' },
    { icono: 'Bs', valor: 'Bs 90', texto: 'Total gastado' },
    { icono: '#', valor: '4', texto: 'Compras totales' }
  ];

  readonly compras = [
    { pedido: 'ORD-2025-001', plan: 'Paquete Mundial 50', compra: '15 Jun 2025', vigencia: '15 Jul 2025', monto: 'Bs 50', estado: 'Activo' },
    { pedido: 'ORD-2025-002', plan: 'Paquete Mundial 30', compra: '01 May 2025', vigencia: '31 Jul 2025', monto: 'Bs 30', estado: 'Activo' },
    { pedido: 'ORD-2025-003', plan: 'Paquete Mundial 10', compra: '15 Mar 2025', vigencia: '20 Mar 2025', monto: 'Bs 10', estado: 'Vencido' },
    { pedido: 'ORD-2024-018', plan: 'Paquete Mundial 10', compra: '10 Dic 2024', vigencia: '15 Dic 2024', monto: 'Bs 10', estado: 'Vencido' }
  ];

  consultar(): void {
    this.consultaForm.markAllAsTouched();
    if (this.consultaForm.invalid) {
      return;
    }

    // TODO: conectar con endpoint real de vigencia y detalle de compras.
    console.info('Consulta de vigencia pendiente', this.consultaForm.getRawValue());
  }

  cancelar(): void {
    this.consultaForm.reset({ instancia: '', captcha: false });
  }
}
