import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';
import { Stepper } from '../stepper/stepper';

@Component({
  imports: [Stepper],
  selector: 'app-foods',
  styleUrl: './foods.css',
  templateUrl: './foods.html',
})
export class Foods implements OnInit {
  readonly builder = inject(LunchBoxBuilderService);
  private router = inject(Router);

  ngOnInit() {
    if (!this.builder.genero()) {
      this.router.navigate(['/lunch-boxes']);
      return;
    }

    if (!this.builder.diseno() || !this.builder.tamano()) {
      this.router.navigate(['/customize']);
    }
  }

  volver() {
    this.router.navigate(['/customize']);
  }

  continuar() {
    if (this.builder.alimentos().length < 1) {
      return;
    }
    this.router.navigate(['/customize/order']);
  }
}
