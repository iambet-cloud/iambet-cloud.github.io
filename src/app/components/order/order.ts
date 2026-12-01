import { Component, OnInit, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';
import { Stepper } from '../stepper/stepper';

@Component({
  imports: [ReactiveFormsModule, Stepper],
  selector: 'app-order',
  styleUrl: './order.css',
  templateUrl: './order.html',
})
export class Order implements OnInit {
  readonly builder = inject(LunchBoxBuilderService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);

  /** El fondo sigue el genero de la ultima lonchera visible. */
  readonly esNino = computed(() => {
    const visibles = this.builder.itemsVisibles();
    return (visibles[visibles.length - 1]?.genero ?? 'nina') === 'nino';
  });

  readonly pedidoForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\- ]{7,15}$/)]],
    direccion: ['', [Validators.required, Validators.minLength(5)]],
    ciudad: ['', [Validators.required]],
    referencia: [''],
    metodoPago: ['tarjeta', [Validators.required]],
  });

  ngOnInit() {
    if (!this.builder.hayLoncheras()) {
      this.router.navigate(['/lunch-boxes']);
      return;
    }

    const sesion = this.auth.sesion();
    if (sesion) {
      this.pedidoForm.patchValue({ nombre: sesion.nombre });
    }
  }

  get f() {
    return this.pedidoForm.controls;
  }

  volver() {
    if (this.builder.diseno() && this.builder.tamano()) {
      this.router.navigate(['/customize/foods']);
      return;
    }

    this.router.navigate(['/lunch-boxes']);
  }

  agregarOtra() {
    this.builder.agregarItemActual();
    this.router.navigate(['/lunch-boxes']);
  }

  quitar(id: string) {
    this.builder.quitarItem(id);

    if (!this.builder.hayLoncheras()) {
      this.router.navigate(['/lunch-boxes']);
    }
  }

  confirmar() {
    if (this.pedidoForm.invalid) {
      this.pedidoForm.markAllAsTouched();
      return;
    }

    const valor = this.pedidoForm.getRawValue();
    const metodoPago = this.builder.metodosPago.find(
      (metodo) => metodo.id === valor.metodoPago,
    );

    if (!metodoPago) {
      return;
    }

    const pedido = this.builder.crearPedido(
      {
        nombre: valor.nombre ?? '',
        telefono: valor.telefono ?? '',
        direccion: valor.direccion ?? '',
        ciudad: valor.ciudad ?? '',
        referencia: valor.referencia ?? '',
      },
      metodoPago,
    );

    if (pedido) {
      this.router.navigate(['/customize/success']);
    }
  }
}
