import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  mensaje= '';
  loginForm: FormGroup = this.fb.group({
    correo: ['', [
      Validators.required,
      Validators.email
    ]],
    password: ['', [
      Validators.required,
      Validators.minLength(5)
    ]]
  });
  iniciarSesion(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
    const { correo, password } = this.loginForm.value;
    const resultado = this.authService.login(correo,password);
    if (resultado){
      this.router.navigate(['/']);
    } else {
      this.mensaje = "Correo o contraseña incorrectos"
    }
  }
  get f() {
    return this.loginForm.controls;
  }
}
