import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';
import { Stepper } from '../stepper/stepper';

@Component({
  imports: [Stepper],
  selector: 'app-success',
  styleUrl: './success.css',
  templateUrl: './success.html',
})
export class Success implements OnInit {
  readonly builder = inject(LunchBoxBuilderService);
  private router = inject(Router);

  ngOnInit() {
    if (!this.builder.pedido()) {
      this.router.navigate(['/lunch-boxes']);
    }
  }

  fechaFormateada(fecha: string): string {
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  nuevoPedido() {
    this.builder.reiniciar();
    this.router.navigate(['/']);
  }
}
