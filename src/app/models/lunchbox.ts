export type Genero = 'nino' | 'nina';
export type TamanoId = 'pequena' | 'mediana' | 'grande';

export interface Alimento {
  id: string;
  nombre: string;
  imagen: string;
}

export interface Diseno {
  id: string;
  nombre: string;
  imagen: string;
  genero: Genero;
  alimentos: Alimento[];
}

export interface TamanoOpcion {
  id: TamanoId;
  nombre: string;
  descripcion: string;
}

export interface MetodoPago {
  id: string;
  nombre: string;
  icono: string;
}

export interface DatosEnvio {
  nombre: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  referencia: string;
}

export interface ItemLonchera {
  id: string;
  genero: Genero;
  diseno: Diseno;
  tamano: TamanoOpcion;
  alimentos: Alimento[];
}

export interface Pedido {
  numero: string;
  fecha: string;
  items: ItemLonchera[];
  metodoPago: MetodoPago;
  envio: DatosEnvio;
}

export interface EstadoBuilder {
  genero: Genero | null;
  diseno: Diseno | null;
  tamano: TamanoOpcion | null;
  alimentos: Alimento[];
  items: ItemLonchera[];
  pedido: Pedido | null;
}
