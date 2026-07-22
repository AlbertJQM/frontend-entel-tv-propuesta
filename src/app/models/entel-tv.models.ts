export type EntelTvIcono = 'gear' | 'football' | 'check' | 'wallet' | 'search' | 'password' | 'device';

export interface EntelTvOpcion {
  titulo: string;
  subtitulo: string;
  etiqueta: string;
  ruta: string;
  icono: EntelTvIcono;
}

export interface EntelTvPaso {
  etiqueta: string;
  activo?: boolean;
  completado?: boolean;
}

export interface EntelTvOperacion {
  titulo: string;
  subtitulo?: string;
  icono: EntelTvIcono;
  pasos: EntelTvPaso[];
  volverA: string;
}

export interface EntelTvPaquete {
  nombre: string;
  dias: number;
  precio: string;
  accesos: string;
  canales: number;
}

export interface EntelTvDispositivo {
  nombre: string;
  tipo: string;
  licencia: string;
}
