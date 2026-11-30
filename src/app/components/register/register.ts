import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  mensaje = '';

  registroForm: FormGroup = this.fb.group({
    nombre: ['', [ 
      Validators.required,
      Validators.minLength(3)
    ]],
    correo: ['', [
      Validators.required,
      Validators.email
    ]],
    password: ['',[
      Validators.required,
      Validators.minLength(5)
    ]],
    confirmarPassword: ['', [
      Validators.required
    ]]
  }, {
    validators: passwordsIguales
  });

  registrar(){
    if(this.registroForm.invalid){
      this.registroForm.markAllAsTouched();
      return;
    }
    const { nombre, correo, password, confirmarPassword } = this.registroForm.value;
    if ( password !== confirmarPassword ){
      this.mensaje = 'Las contraseñas no coinciden, che';
      return;
    }
    const resultado = this.authService.registrar({nombre, correo, password});
    if (resultado) {
      this.router.navigate(['/login']);
    } else {
      this.mensaje = "El correo ya esta registrado";
    }
  }
  get f() {
    return this.registroForm.controls;
  }
}
export const passwordsIguales: ValidatorFn =
  (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const confirmar = control.get('confirmarPassword')?.value;
    if (!password || !confirmar) {
      return null;
    }
    return password === confirmar
      ? null
      : { passwordMismatch: true };
  };