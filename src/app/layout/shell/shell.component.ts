import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { NavegacionControlService } from '../../core/services/navegacion-control.service';
import { TemaService } from '../../core/services/tema.service';
import { LogoEntelTvComponent } from '../../shared/components/logo-entel-tv/logo-entel-tv.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoEntelTvComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css'
})
export class ShellComponent implements OnInit {
  constructor(
    public temaService: TemaService,
    private navegacionControl: NavegacionControlService
  ) {}

  ngOnInit(): void {
    this.temaService.iniciar();
    this.navegacionControl.bloquearRetrocesoEnOpciones();
  }
}
