import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-lunch-boxes',
  styleUrl: './lunch-boxes.css',
  templateUrl: './lunch-boxes.html',
})
export class LunchBoxes {
  private authService = inject(AuthService);
  private router = inject(Router);

  comprar() {

    if (!this.authService.estaAutenticado()) {
      alert('Debes iniciar sesión para realizar una compra');
      this.router.navigate(['/login']);
      return;
    }
    // Si está autenticado, ejecutamos la acción
    alert('¡Compra habilitada!');
  }
}