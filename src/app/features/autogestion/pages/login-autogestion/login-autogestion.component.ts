import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';

import { AutogestionService } from '../../services/autogestion.service';
import { EntelTvOperacion } from '../../../../models/entel-tv.models';
import { AccionesFormularioComponent } from '../../../../shared/components/acciones-formulario/acciones-formulario.component';
import { CaptchaPlaceholderComponent } from '../../../../shared/components/captcha-placeholder/captcha-placeholder.component';
import { LayoutOperacionComponent } from '../../../../shared/components/layout-operacion/layout-operacion.component';

@Component({
  selector: 'app-login-autogestion',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, LayoutOperacionComponent, CaptchaPlaceholderComponent, AccionesFormularioComponent],
  templateUrl: './login-autogestion.component.html',
  styleUrl: './login-autogestion.component.css'
})
export class LoginAutogestionComponent implements OnInit {
  flujo = 'cambio-contrasena';
  cargando = false;
  form = new FormGroup({
    usuario: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(80)] }),
    contrasena: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(80)] }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  config!: EntelTvOperacion;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private autogestionService: AutogestionService
  ) {}

  ngOnInit(): void {
    this.flujo = this.route.snapshot.data['flujo'] ?? 'cambio-contrasena';
    const segundoPaso = this.flujo === 'cambio-dispositivos' ? 'Tus dispositivos' : this.flujo === 'cambio-licencias' ? 'Cambio de licencias' : 'Cambio de contraseña';
    this.config = {
      titulo: 'Autogestiona tu cuenta',
      icono: 'gear',
      volverA: '/autogestion',
      pasos: [{ etiqueta: 'Ingresa tus datos', activo: true }, { etiqueta: segundoPaso }]
    };
  }

  ingresar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cargando) {
      return;
    }

    this.cargando = true;
    this.autogestionService.validarUsuario(this.form.controls.usuario.value, this.form.controls.contrasena.value).subscribe(() => {
      this.cargando = false;
      const destino = this.flujo === 'cambio-dispositivos' ? 'detalle' : 'formulario';
      this.router.navigate(['/autogestion', this.flujo, destino]);
    });
  }

  cancelar(): void {
    this.router.navigate(['/autogestion']);
  }
}
