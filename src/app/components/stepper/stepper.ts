import { Component, input } from '@angular/core';

interface PasoWizard {
  numero: number;
  etiqueta: string;
}

@Component({
  selector: 'app-stepper',
  imports: [],
  templateUrl: './stepper.html',
  styleUrl: './stepper.css',
})
export class Stepper {
  readonly paso = input<number>(1);

  readonly pasos: PasoWizard[] = [
    { numero: 1, etiqueta: 'Género' },
    { numero: 2, etiqueta: 'Diseño' },
    { numero: 3, etiqueta: 'Alimentos' },
    { numero: 4, etiqueta: 'Pedido' },
    { numero: 5, etiqueta: 'Listo' },
  ];
}
