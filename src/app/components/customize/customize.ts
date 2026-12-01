import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';
import { Stepper } from '../stepper/stepper';

@Component({
  imports: [Stepper],
  selector: 'app-customize',
  styleUrl: './customize.css',
  templateUrl: './customize.html',
})
export class Customize implements OnInit {
  readonly builder = inject(LunchBoxBuilderService);
  private router = inject(Router);

  ngOnInit() {
    if (!this.builder.genero()) {
      this.router.navigate(['/lunch-boxes']);
    }
  }

  puedeContinuar(): boolean {
    return !!this.builder.diseno() && !!this.builder.tamano();
  }

  volver() {
    this.router.navigate(['/lunch-boxes']);
  }

  continuar() {
    if (!this.puedeContinuar()) {
      return;
    }
    this.router.navigate(['/customize/foods']);
  }
}
