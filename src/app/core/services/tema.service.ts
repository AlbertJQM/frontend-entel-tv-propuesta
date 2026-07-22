import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly storageKey = 'entel-tv-theme';

  iniciar(): void {
    const tema = localStorage.getItem(this.storageKey) ?? 'light';
    document.documentElement.dataset['theme'] = tema;
  }

  alternar(): void {
    const actual = document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light';
    const siguiente = actual === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset['theme'] = siguiente;
    localStorage.setItem(this.storageKey, siguiente);
  }

  esOscuro(): boolean {
    return document.documentElement.dataset['theme'] === 'dark';
  }
}
