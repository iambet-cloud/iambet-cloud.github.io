import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Genero } from '../../models/lunchbox';
import { AuthService } from '../../services/auth-service';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';
import { Stepper } from '../stepper/stepper';

interface OpcionGenero {
  genero: Genero;
  etiqueta: string;
  imagen: string;
}

@Component({
  imports: [Stepper],
  selector: 'app-lunch-boxes',
  styleUrl: './lunch-boxes.css',
  templateUrl: './lunch-boxes.html',
})
export class LunchBoxes {
  private authService = inject(AuthService);
  private router = inject(Router);
  private builder = inject(LunchBoxBuilderService);

  readonly opciones: OpcionGenero[] = [
    { genero: 'nino', etiqueta: 'Niño', imagen: 'assets/img/choice/choice-boy.jpeg' },
    { genero: 'nina', etiqueta: 'Niña', imagen: 'assets/img/choice/choice-girl.jpeg' },
  ];

  elegir(genero: Genero) {
    this.builder.seleccionarGenero(genero);

    if (!this.authService.estaAutenticado()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/customize' },
      });
      return;
    }

    this.router.navigate(['/customize']);
  }
}
