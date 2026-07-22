import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-captcha-placeholder',
  standalone: true,
  templateUrl: './captcha-placeholder.component.html',
  styleUrl: './captcha-placeholder.component.css'
})
export class CaptchaPlaceholderComponent {
  verificado = false;
  @Output() cambio = new EventEmitter<boolean>();

  alternar(): void {
    // TODO: reemplazar este estado local por el token emitido por Google reCAPTCHA.
    this.verificado = !this.verificado;
    this.cambio.emit(this.verificado);
  }
}
