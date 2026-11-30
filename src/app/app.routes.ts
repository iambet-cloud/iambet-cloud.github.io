import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { NoEncontrado } from './components/no-encontrado/no-encontrado';
import { Login } from './components/login/login';

export const routes: Routes = [
    { path: '', component: Inicio},
    { path: 'login', component: Login},
    { path: '**', component: NoEncontrado }
];
