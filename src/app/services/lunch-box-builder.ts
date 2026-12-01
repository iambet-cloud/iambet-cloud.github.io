import { Injectable, computed, effect, signal } from '@angular/core';
import { Alimento, DatosEnvio, Diseno, EstadoBuilder, Genero, ItemLonchera, MetodoPago, Pedido, TamanoOpcion } from '../models/lunchbox';

const STORAGE_KEY = 'lunchboxBuilder:v3';

const alimentosOso: Alimento[] = [
  { id: 'oso-pera', 
    nombre: 'Cubitos de pera', 
    imagen: 'assets/img/food-oso/bear-cubitos-pera.jpeg' 
  },
  {
    id: 'oso-kiwi',
    nombre: 'Kiwi, piña y fresa, cut flowers',
    imagen: 'assets/img/food-oso/bear-kiwi-piña-fresa.jpeg',
  },
  {
    id: 'oso-muffin',
    nombre: 'Muffin de huevo y queso',
    imagen: 'assets/img/food-oso/bear-muffin-huevos-queso.jpeg',
  },
  {
    id: 'oso-omelette',
    nombre: 'Omelette de huevo y espinaca',
    imagen: 'assets/img/food-oso/bear-omellete-huevo-espinaca.jpeg',
  },
  {
    id: 'oso-durazno',
    nombre: 'Refresco de durazno',
    imagen: 'assets/img/food-oso/bear-refresco-durazno.jpeg',
  },
  {
    id: 'oso-maracuya',
    nombre: 'Refresco de maracuyá',
    imagen: 'assets/img/food-oso/bear-refresco-maracuya.jpeg',
  },
  {
    id: 'oso-pavita',
    nombre: 'Rollitos de pavita y queso',
    imagen: 'assets/img/food-oso/bear-rollitos-pavita-queso.jpeg',
  },
  {
    id: 'oso-pollo',
    nombre: 'Sándwich de pollo',
    imagen: 'assets/img/food-oso/bear-sandwich-pollo.jpeg',
  },
];

const alimentosBuho: Alimento[] = [
  {
    id: 'buho-arandanos',
    nombre: 'Arándanos a la mitad',
    imagen: 'assets/img/food-buho/owl-arandanos-mitad.jpeg',
  },
  {
    id: 'buho-bolitas',
    nombre: 'Bolitas de plátano y avena',
    imagen: 'assets/img/food-buho/owl-bolitas-platano-avena.jpeg',
  },
  {
    id: 'buho-chicha',
    nombre: 'Chicha morada',
    imagen: 'assets/img/food-buho/owl-chicha-morada.jpeg',
  },
  {
    id: 'buho-croquetas',
    nombre: 'Croquetas de atún y camote',
    imagen: 'assets/img/food-buho/owl-croquetas-atun-camote.jpeg',
  },
  {
    id: 'buho-palta',
    nombre: 'Cubitos de palta',
    imagen: 'assets/img/food-buho/owl-cubitos-palta.jpeg',
  },
  {
    id: 'buho-hamburguesa',
    nombre: 'Hamburguesa de pollo',
    imagen: 'assets/img/food-buho/owl-hamburguesa-pollo.jpeg',
  },
  {
    id: 'buho-hierba-luisa',
    nombre: 'Infusión de hierba luisa',
    imagen: 'assets/img/food-buho/owl-hierba-luisa.jpeg',
  },
  {
    id: 'buho-uvas',
    nombre: 'Uvas en mitades',
    imagen: 'assets/img/food-buho/owl-uvas-cuartos.jpeg',
  },
];

const alimentosConejo: Alimento[] = [
  {
    id: 'conejo-camote',
    nombre: 'Bastones de camote',
    imagen: 'assets/img/food-conejo/rabbit-bastones-camote.jpeg',
  },
  {
    id: 'conejo-papaya',
    nombre: 'Cubitos de papaya y sandía',
    imagen: 'assets/img/food-conejo/rabbit-cubitos-papaya-sandia.jpeg',
  },
  {
    id: 'conejo-manzana',
    nombre: 'Jugo de manzana',
    imagen: 'assets/img/food-conejo/rabbit-jugo-manzana.jpeg',
  },
  {
    id: 'conejo-pina',
    nombre: 'Jugo de piña',
    imagen: 'assets/img/food-conejo/rabbit-jugo-piña.jpeg',
  },
  {
    id: 'conejo-mandarina',
    nombre: 'Mandarina y plátano',
    imagen: 'assets/img/food-conejo/rabbit-mandarina-platano.jpeg',
  },
  {
    id: 'conejo-muffin',
    nombre: 'Muffin de plátano y avena',
    imagen: 'assets/img/food-conejo/rabbit-muffin-platano-avena.jpeg',
  },
  {
    id: 'conejo-panqueques',
    nombre: 'Panqueques de avena y plátano',
    imagen: 'assets/img/food-conejo/rabbit-panqueques-avena-platano.jpeg',
  },
  {
    id: 'conejo-palta',
    nombre: 'Zanahoria con puré de palta',
    imagen: 'assets/img/food-conejo/rabbit-rodajas-zanahorias-pure-palta.jpeg',
  },
];

/**
 * Holds the state of the lunch box wizard (steps 1 to 5) and the catalogs
 * used by each step. State lives in memory and is mirrored to sessionStorage
 * so a refresh does not lose the user's progress.
 */
@Injectable({
  providedIn: 'root',
})
export class LunchBoxBuilderService {
  readonly maxAlimentos = 3;

  readonly disenos: Diseno[] = [
    {
      id: 'nino-oso',
      nombre: 'Oso',
      imagen: 'assets/img/lunch-boxes/lunch-bear-boy.jpeg',
      genero: 'nino',
      alimentos: alimentosOso,
    },
    {
      id: 'nino-buho',
      nombre: 'Búho',
      imagen: 'assets/img/lunch-boxes/lunch-owl-boy.jpeg',
      genero: 'nino',
      alimentos: alimentosBuho,
    },
    {
      id: 'nino-conejo',
      nombre: 'Conejo',
      imagen: 'assets/img/lunch-boxes/lunch-rabbit-boy.jpeg',
      genero: 'nino',
      alimentos: alimentosConejo,
    },
    {
      id: 'nina-oso',
      nombre: 'Oso',
      imagen: 'assets/img/lunch-boxes/lunch-bear-girl.jpeg',
      genero: 'nina',
      alimentos: alimentosOso,
    },
    {
      id: 'nina-buho',
      nombre: 'Búho',
      imagen: 'assets/img/lunch-boxes/lunch-owl-girl.jpeg',
      genero: 'nina',
      alimentos: alimentosBuho,
    },
    {
      id: 'nina-conejo',
      nombre: 'Conejo',
      imagen: 'assets/img/lunch-boxes/lunch-rabbit-girl.jpeg',
      genero: 'nina',
      alimentos: alimentosConejo,
    },
  ];

  readonly tamanos: TamanoOpcion[] = [
    { id: 'pequena', nombre: 'Pequeña', descripcion: '(15 x 12 cm)' },
    { id: 'mediana', nombre: 'Mediana', descripcion: '(17 x 14 cm)' },
    { id: 'grande', nombre: 'Grande', descripcion: '(20 x 16 cm)' },
  ];

  readonly metodosPago: MetodoPago[] = [
    { id: 'tarjeta', nombre: 'Tarjeta de crédito o débito', icono: 'fa-credit-card' },
    { id: 'efectivo', nombre: 'Pago contra entrega', icono: 'fa-money-bill-wave' },
    { id: 'transferencia', nombre: 'Transferencia bancaria', icono: 'fa-building-columns' },
  ];

  readonly genero = signal<Genero | null>(null);
  readonly diseno = signal<Diseno | null>(null);
  readonly tamano = signal<TamanoOpcion | null>(null);
  readonly alimentos = signal<Alimento[]>([]);
  readonly items = signal<ItemLonchera[]>([]);
  readonly pedido = signal<Pedido | null>(null);

  readonly disenosPorGenero = computed(() =>
    this.disenos.filter((diseno) => diseno.genero === this.genero()),
  );

  readonly esNino = computed(() => this.genero() === 'nino');

  readonly alimentosDisponibles = computed(() => this.diseno()?.alimentos ?? []);

  /** Lonchera que se esta armando en el wizard, lista para sumarse al pedido. */
  readonly itemActual = computed<ItemLonchera | null>(() => {
    const genero = this.genero();
    const diseno = this.diseno();
    const tamano = this.tamano();
    const alimentos = this.alimentos();

    if (!genero || !diseno || !tamano || alimentos.length < 1) {
      return null;
    }

    return { id: 'actual', genero, diseno, tamano, alimentos };
  });

  /** Loncheras confirmadas mas la que se esta armando. */
  readonly itemsVisibles = computed<ItemLonchera[]>(() => {
    const actual = this.itemActual();
    return actual ? [...this.items(), actual] : this.items();
  });

  readonly totalLoncheras = computed(() => this.itemsVisibles().length);

  readonly hayLoncheras = computed(() => this.totalLoncheras() > 0);

  constructor() {
    const guardado = this.leerEstado();
    if (guardado) {
      this.genero.set(guardado.genero);
      this.diseno.set(guardado.diseno);
      this.tamano.set(guardado.tamano);
      this.alimentos.set(guardado.alimentos ?? []);
      this.items.set(guardado.items ?? []);
      this.pedido.set(guardado.pedido ?? null);
    }

    effect(() => {
      const estado: EstadoBuilder = {
        genero: this.genero(),
        diseno: this.diseno(),
        tamano: this.tamano(),
        alimentos: this.alimentos(),
        items: this.items(),
        pedido: this.pedido(),
      };
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
      } catch {
        // sessionStorage may be unavailable; the in-memory state still works.
      }
    });
  }

  private leerEstado(): EstadoBuilder | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EstadoBuilder) : null;
    } catch {
      return null;
    }
  }

  seleccionarGenero(genero: Genero) {
    if (this.genero() !== genero) {
      this.genero.set(genero);
      this.diseno.set(null);
      this.alimentos.set([]);
    }
  }

  seleccionarDiseno(diseno: Diseno) {
    if (this.diseno()?.id !== diseno.id) {
      this.alimentos.set([]);
    }
    this.diseno.set(diseno);
  }

  seleccionarTamano(tamano: TamanoOpcion) {
    this.tamano.set(tamano);
  }

  estaAlimentoSeleccionado(alimento: Alimento): boolean {
    return this.alimentos().some((item) => item.id === alimento.id);
  }

  toggleAlimento(alimento: Alimento) {
    const actuales = this.alimentos();

    if (actuales.some((item) => item.id === alimento.id)) {
      this.alimentos.set(actuales.filter((item) => item.id !== alimento.id));
      return;
    }

    if (actuales.length >= this.maxAlimentos) {
      return;
    }

    this.alimentos.set([...actuales, alimento]);
  }

  /** Suma la lonchera en curso al pedido y deja el wizard listo para otra. */
  agregarItemActual(): boolean {
    const actual = this.itemActual();

    if (!actual) {
      return false;
    }

    this.items.set([...this.items(), { ...actual, id: this.generarIdItem() }]);
    this.limpiarSeleccion();
    return true;
  }

  quitarItem(id: string) {
    if (id === 'actual') {
      this.limpiarSeleccion();
      return;
    }

    this.items.set(this.items().filter((item) => item.id !== id));
  }

  private limpiarSeleccion() {
    this.genero.set(null);
    this.diseno.set(null);
    this.tamano.set(null);
    this.alimentos.set([]);
  }

  private generarIdItem(): string {
    return `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  crearPedido(envio: DatosEnvio, metodoPago: MetodoPago): Pedido | null {
    const actual = this.itemActual();
    const items = actual
      ? [...this.items(), { ...actual, id: this.generarIdItem() }]
      : this.items();

    if (items.length === 0) {
      return null;
    }

    const pedido: Pedido = {
      numero: this.generarNumeroPedido(),
      fecha: new Date().toISOString(),
      items,
      metodoPago,
      envio,
    };

    this.items.set(items);
    this.limpiarSeleccion();
    this.pedido.set(pedido);
    return pedido;
  }

  private generarNumeroPedido(): string {
    const aleatorio = Math.floor(1000 + Math.random() * 9000);
    return `YH-${Date.now().toString().slice(-6)}-${aleatorio}`;
  }

  reiniciar() {
    this.limpiarSeleccion();
    this.items.set([]);
    this.pedido.set(null);
  }
}
