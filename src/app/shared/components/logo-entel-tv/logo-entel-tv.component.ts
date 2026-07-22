import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo-entel-tv',
  standalone: true,
  templateUrl: './logo-entel-tv.component.html',
  styleUrl: './logo-entel-tv.component.css'
})
export class LogoEntelTvComponent {
  @Input() compacto = false;
}
