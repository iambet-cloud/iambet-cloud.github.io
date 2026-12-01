import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { LunchBoxBuilderService } from '../../services/lunch-box-builder';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  authService = inject(AuthService);
  private router = inject(Router);
  readonly builder = inject(LunchBoxBuilderService);

  mostrarTarjeta = false;
  mostrarCarrito = false;
  mostrarMenu = false;

  readonly hayLoncheras = computed(() => this.builder.totalLoncheras() > 0);

  cerrarSesion() {
    this.authService.cerrarSesion();
    this.router.navigate(['/login']);
  }

  toggleTarjeta() {
    this.mostrarTarjeta = !this.mostrarTarjeta;
    if (this.mostrarTarjeta) {
      this.mostrarCarrito = false;
      this.mostrarMenu = false;
    }
  }

  toggleCarrito() {
    this.mostrarCarrito = !this.mostrarCarrito;
    if (this.mostrarCarrito) {
      this.mostrarTarjeta = false;
      this.mostrarMenu = false;
    }
  }

  toggleMenu() {
    this.mostrarMenu = !this.mostrarMenu;
    if (this.mostrarMenu) {
      this.mostrarTarjeta = false;
      this.mostrarCarrito = false;
    }
  }

  cerrarMenu() {
    this.mostrarMenu = false;
  }

  irAlPedido() {
    this.mostrarCarrito = false;

    if (this.builder.pedido()) {
      this.router.navigate(['/customize/success']);
      return;
    }

    if (this.hayLoncheras()) {
      this.router.navigate(['/customize/order']);
      return;
    }

    this.router.navigate(['/lunch-boxes']);
  }

  quitar(id: string) {
    this.builder.quitarItem(id);
  }

  login() {
    this.router.navigate(['/login']);
  }
}
