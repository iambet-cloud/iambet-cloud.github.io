import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { NoEncontrado } from './components/no-encontrado/no-encontrado';
import { Login } from './components/login/login';
import { LunchBoxes } from './components/lunch-boxes/lunch-boxes';
import { Customize } from './components/customize/customize';
import { Foods } from './components/foods/foods';
import { Order } from './components/order/order';
import { Success } from './components/success/success';
import { Contact } from './components/contact/contact';
import { Cart } from './components/cart/cart';
import { Register } from './components/register/register';

export const routes: Routes = [
    { path: '', component: Inicio},
    { path: 'login', component: Login},
    { path: 'register', component: Register},
    { path: 'lunch-boxes', component: LunchBoxes},
    { path: 'customize/order', component: Order},
    { path: 'customize/success', component: Success},
    { path: 'customize/foods', component: Foods},
    { path: 'customize', component: Customize},
    { path: 'contact', component: Contact},
    { path: 'cart', component: Cart},
    { path: '**', component: NoEncontrado }
];
