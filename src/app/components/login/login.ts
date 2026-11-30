import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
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
  private route = inject(ActivatedRoute);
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
    if (resultado) {
      const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/lunch-boxes';
      this.router.navigateByUrl(returnUrl);
    } else {
      this.mensaje = 'Correo o contraseña incorrectos';
    }
  }
  get f() {
    return this.loginForm.controls;
  }
}
