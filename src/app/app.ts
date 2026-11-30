import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  MostrarNav = true;
  constructor(public router: Router) {
    this.router.events.subscribe(() => {
      this.MostrarNav =
        this.router.url !== '/login' &&
        this.router.url !== '/register';
    });
  }
}