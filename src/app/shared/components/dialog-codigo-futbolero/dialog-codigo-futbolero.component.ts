import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { CaptchaPlaceholderComponent } from '../captcha-placeholder/captcha-placeholder.component';

@Component({
  selector: 'app-dialog-codigo-futbolero',
  standalone: true,
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, CaptchaPlaceholderComponent],
  templateUrl: './dialog-codigo-futbolero.component.html',
  styleUrl: './dialog-codigo-futbolero.component.css'
})
export class DialogCodigoFutboleroComponent {
  form = new FormGroup({
    documento: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(20)] }),
    complemento: new FormControl('', { nonNullable: true, validators: Validators.maxLength(2) }),
    instancia: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(80)] }),
    captcha: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })
  });

  constructor(private dialogRef: MatDialogRef<DialogCodigoFutboleroComponent>) {}

  reenviar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    // TODO: conectar este dialog con el endpoint real de reenvio de codigo futbolero.
    this.dialogRef.close(this.form.getRawValue());
  }

  cerrar(): void {
    this.dialogRef.close();
  }
}
